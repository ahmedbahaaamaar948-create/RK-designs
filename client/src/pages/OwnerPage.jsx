import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ImagePlus, LoaderCircle, Lock, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import Brand from '../components/Brand';
import { defaultProfile } from '../data/content';
import {
  createOwnerProject,
  deleteOwnerEnquiry,
  deleteOwnerProject,
  fetchOwnerEnquiries,
  fetchOwnerProjects,
  fetchProfile,
  getOwnerSession,
  loginOwner,
  logoutOwner,
  updateEnquiryStatus,
  updateOwnerProfile,
  updateOwnerProject,
  uploadOwnerImage,
} from '../services/api';

const EMPTY_PROJECT = {
  _id: '',
  title: '',
  category: '',
  location: '',
  description: '',
  imageUrl: '',
  tagsText: '',
  featured: false,
  published: true,
};

export default function OwnerPage() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState('projects');
  const [notice, setNotice] = useState({ type: '', text: '' });

  const [profile, setProfile] = useState(defaultProfile);
  const [profileBusy, setProfileBusy] = useState(false);

  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [projectBusy, setProjectBusy] = useState(false);
  const [uploadingField, setUploadingField] = useState('');

  const [enquiries, setEnquiries] = useState([]);

  async function loadOwnerData() {
    const [profileData, projectsData, enquiriesData] = await Promise.all([
      fetchProfile(),
      fetchOwnerProjects(),
      fetchOwnerEnquiries(),
    ]);
    if (profileData) setProfile((current) => ({ ...current, ...profileData }));
    setProjects(Array.isArray(projectsData) ? projectsData : []);
    setEnquiries(Array.isArray(enquiriesData) ? enquiriesData : []);
  }

  useEffect(() => {
    let active = true;
    getOwnerSession()
      .then(async (session) => {
        if (!active) return;
        setConfigured(session?.configured !== false);
        const authed = Boolean(session?.authenticated);
        setAuthenticated(authed);
        if (authed) await loadOwnerData();
      })
      .catch(() => {
        if (active) setAuthError('Unable to reach the server right now.');
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => { active = false; };
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError('');
    try {
      await loginOwner(password);
      setPassword('');
      setAuthenticated(true);
      await loadOwnerData();
    } catch (error) {
      setAuthError(error?.response?.data?.message || 'Sign in failed.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    await logoutOwner().catch(() => {});
    setAuthenticated(false);
    setNotice({ type: '', text: '' });
  }

  async function handleImageUpload(file, target) {
    if (!file) return;
    setUploadingField(target);
    setNotice({ type: '', text: '' });
    try {
      const uploaded = await uploadOwnerImage(file);
      if (target === 'project') {
        setProjectForm((prev) => ({ ...prev, imageUrl: uploaded.url }));
      } else if (target === 'heroImageUrl' || target === 'ownerPhotoUrl') {
        setProfile((prev) => ({ ...prev, [target]: uploaded.url }));
      }
      setNotice({ type: 'success', text: 'Picture uploaded. Save your changes to publish it on the user page.' });
    } catch (error) {
      setNotice({ type: 'error', text: error?.response?.data?.message || 'Image upload failed.' });
    } finally {
      setUploadingField('');
    }
  }

  async function handleProjectSubmit(event) {
    event.preventDefault();
    setProjectBusy(true);
    setNotice({ type: '', text: '' });
    const payload = {
      title: projectForm.title,
      category: projectForm.category,
      location: projectForm.location,
      description: projectForm.description,
      imageUrl: projectForm.imageUrl,
      tags: projectForm.tagsText,
      featured: projectForm.featured,
      published: projectForm.published,
    };
    try {
      if (projectForm._id) {
        await updateOwnerProject(projectForm._id, payload);
        setNotice({ type: 'success', text: 'Project updated.' });
      } else {
        await createOwnerProject(payload);
        setNotice({ type: 'success', text: 'Project added to the website.' });
      }
      setProjectForm(EMPTY_PROJECT);
      setProjects(await fetchOwnerProjects());
    } catch (error) {
      setNotice({ type: 'error', text: error?.response?.data?.message || 'Could not save project.' });
    } finally {
      setProjectBusy(false);
    }
  }

  function startEditProject(project) {
    setProjectForm({
      _id: project._id,
      title: project.title || '',
      category: project.category || '',
      location: project.location || '',
      description: project.description || '',
      imageUrl: project.imageUrl || '',
      tagsText: Array.isArray(project.tags) ? project.tags.join(', ') : '',
      featured: Boolean(project.featured),
      published: project.published !== false,
    });
    setTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDeleteProject(id) {
    setNotice({ type: '', text: '' });
    try {
      await deleteOwnerProject(id);
      setProjects((prev) => prev.filter((item) => item._id !== id));
      if (projectForm._id === id) setProjectForm(EMPTY_PROJECT);
      setNotice({ type: 'success', text: 'Project removed.' });
    } catch (error) {
      setNotice({ type: 'error', text: error?.response?.data?.message || 'Could not delete project.' });
    }
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileBusy(true);
    setNotice({ type: '', text: '' });
    try {
      const response = await updateOwnerProfile(profile);
      if (response?.data) setProfile((prev) => ({ ...prev, ...response.data }));
      setNotice({ type: 'success', text: 'Profile and page settings saved.' });
    } catch (error) {
      setNotice({ type: 'error', text: error?.response?.data?.message || 'Could not save profile.' });
    } finally {
      setProfileBusy(false);
    }
  }

  async function handleEnquiryStatus(id, status) {
    try {
      const updated = await updateEnquiryStatus(id, status);
      setEnquiries((prev) => prev.map((item) => (item._id === id ? updated : item)));
    } catch (error) {
      setNotice({ type: 'error', text: error?.response?.data?.message || 'Could not update enquiry status.' });
    }
  }

  async function handleDeleteEnquiry(id) {
    try {
      await deleteOwnerEnquiry(id);
      setEnquiries((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      setNotice({ type: 'error', text: error?.response?.data?.message || 'Could not delete enquiry.' });
    }
  }

  if (checking) {
    return (
      <div className="owner-shell">
        <div className="owner-login-card">
          <LoaderCircle className="spin" size={22} />
          <p>Checking owner session…</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="owner-shell">
        <div className="owner-login-card">
          <div className="owner-login-brand">
            <Brand brandName={profile.brandName} brandTagline={profile.brandTagline} />
          </div>
          <div className="kicker"><Lock size={12} /> Protected Owner Portal</div>
          <h1>Owner Sign In</h1>
          <p className="owner-muted">Enter the owner password from <code>server/.env</code> to manage pictures, projects, profile content, and enquiries.</p>
          {!configured && (
            <p className="form-status error"><code>OWNER_PASSWORD</code> is not configured in <code>server/.env</code>.</p>
          )}
          <form className="owner-form" onSubmit={handleLogin}>
            <label>
              Owner password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                placeholder="Enter owner password"
              />
            </label>
            {authError && <p className="form-status error" role="alert">{authError}</p>}
            <button className="btn btn-dark form-submit" type="submit" disabled={authBusy || !configured}>
              {authBusy ? <LoaderCircle className="spin" size={15} /> : 'Unlock Owner Page'}
            </button>
          </form>
          <Link className="owner-back-link" to="/"><ArrowLeft size={14} /> Back to user website</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="owner-dashboard">
      <header className="owner-topbar">
        <div className="wrap owner-topbar-inner">
          <Brand brandName={profile.brandName} brandTagline={profile.brandTagline} />
          <div className="owner-topbar-actions">
            <Link className="btn btn-ghost" to="/">View User Page ↗</Link>
            <button className="btn btn-primary" type="button" onClick={handleLogout}><LogOut size={14} /> Sign out</button>
          </div>
        </div>
      </header>

      <main className="wrap owner-main">
        <div className="owner-tabs" role="tablist">
          <button type="button" className={tab === 'projects' ? 'is-active' : ''} onClick={() => setTab('projects')}>
            Projects & Pictures ({projects.length})
          </button>
          <button type="button" className={tab === 'profile' ? 'is-active' : ''} onClick={() => setTab('profile')}>
            Profile & Page Content
          </button>
          <button type="button" className={tab === 'enquiries' ? 'is-active' : ''} onClick={() => setTab('enquiries')}>
            Enquiries ({enquiries.length})
          </button>
        </div>

        {notice.text && (
          <p className={`form-status ${notice.type}`} role="status">
            {notice.type === 'success' && <CheckCircle2 size={16} />}
            {notice.text}
          </p>
        )}

        {tab === 'projects' && (
          <div className="owner-grid">
            <section className="owner-card">
              <div className="owner-card-head">
                <h2>{projectForm._id ? 'Edit Project' : 'Add Project & Picture'}</h2>
                {projectForm._id && (
                  <button className="btn btn-outline" type="button" onClick={() => setProjectForm(EMPTY_PROJECT)}>
                    Cancel edit
                  </button>
                )}
              </div>
              <form className="owner-form" onSubmit={handleProjectSubmit}>
                <label>
                  Project title
                  <input value={projectForm.title} onChange={(e) => setProjectForm((p) => ({ ...p, title: e.target.value }))} required placeholder="e.g. Commercial Tower Structure" />
                </label>
                <div className="form-grid">
                  <label>
                    Category
                    <input value={projectForm.category} onChange={(e) => setProjectForm((p) => ({ ...p, category: e.target.value }))} required placeholder="e.g. Commercial · Egypt" />
                  </label>
                  <label>
                    Location
                    <input value={projectForm.location} onChange={(e) => setProjectForm((p) => ({ ...p, location: e.target.value }))} placeholder="e.g. Cairo, Egypt" />
                  </label>
                </div>
                <label>
                  Description
                  <textarea rows="4" value={projectForm.description} onChange={(e) => setProjectForm((p) => ({ ...p, description: e.target.value }))} required placeholder="Describe scope, structural systems, and engineering delivery..." />
                </label>
                <label>
                  Tags (comma-separated)
                  <input value={projectForm.tagsText} onChange={(e) => setProjectForm((p) => ({ ...p, tagsText: e.target.value }))} placeholder="Commercial, Post-tension, BIM" />
                </label>

                <div className="owner-upload-box">
                  <label>
                    Project picture URL (or upload below)
                    <input value={projectForm.imageUrl} onChange={(e) => setProjectForm((p) => ({ ...p, imageUrl: e.target.value }))} placeholder="/uploads/... or https://..." />
                  </label>
                  <label className="owner-upload-btn">
                    <ImagePlus size={15} />
                    <span>{uploadingField === 'project' ? 'Uploading…' : 'Upload picture (JPG, PNG, WebP)'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      hidden
                      disabled={uploadingField === 'project'}
                      onChange={(e) => handleImageUpload(e.target.files?.[0], 'project')}
                    />
                  </label>
                  {projectForm.imageUrl && (
                    <img className="owner-preview-img" src={projectForm.imageUrl} alt="Project preview" />
                  )}
                </div>

                <div className="owner-checks">
                  <label className="owner-check">
                    <input type="checkbox" checked={projectForm.featured} onChange={(e) => setProjectForm((p) => ({ ...p, featured: e.target.checked }))} />
                    Featured card (large slot)
                  </label>
                  <label className="owner-check">
                    <input type="checkbox" checked={projectForm.published} onChange={(e) => setProjectForm((p) => ({ ...p, published: e.target.checked }))} />
                    Published on user page
                  </label>
                </div>

                <button className="btn btn-dark form-submit" type="submit" disabled={projectBusy}>
                  {projectBusy ? <LoaderCircle className="spin" size={15} /> : <Plus size={15} />}
                  {projectForm._id ? 'Update Project' : 'Add Project'}
                </button>
              </form>
            </section>

            <section className="owner-card">
              <h2>Current Projects ({projects.length})</h2>
              <div className="owner-list">
                {projects.map((project) => (
                  <article className="owner-list-item" key={project._id}>
                    <div className="owner-list-media">
                      {project.imageUrl ? (
                        <img src={project.imageUrl} alt={project.title} />
                      ) : (
                        <div className="owner-no-img">SVG</div>
                      )}
                    </div>
                    <div className="owner-list-body">
                      <small>{project.category} {!project.published && '· Hidden'}</small>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                    <div className="owner-list-actions">
                      <button type="button" className="btn btn-outline" onClick={() => startEditProject(project)} title="Edit">
                        <Pencil size={14} />
                      </button>
                      <button type="button" className="btn btn-outline" onClick={() => handleDeleteProject(project._id)} title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </article>
                ))}
                {projects.length === 0 && <p className="owner-muted">No projects in MongoDB yet.</p>}
              </div>
            </section>
          </div>
        )}

        {tab === 'profile' && (
          <section className="owner-card">
            <h2>Edit Profile & User Page Content</h2>
            <form className="owner-form" onSubmit={handleProfileSubmit}>
              <div className="form-grid">
                <label>
                  Brand name
                  <input value={profile.brandName} onChange={(e) => setProfile((p) => ({ ...p, brandName: e.target.value }))} />
                </label>
                <label>
                  Brand tagline
                  <input value={profile.brandTagline} onChange={(e) => setProfile((p) => ({ ...p, brandTagline: e.target.value }))} />
                </label>
              </div>

              <h3>Owner / Leadership Profile (shown on user page when filled)</h3>
              <div className="form-grid">
                <label>
                  Owner / Principal name
                  <input value={profile.ownerName} onChange={(e) => setProfile((p) => ({ ...p, ownerName: e.target.value }))} placeholder="e.g. Dr. Reda / Eng. Ahmed Bahaa" />
                </label>
                <label>
                  Role / Title
                  <input value={profile.ownerRole} onChange={(e) => setProfile((p) => ({ ...p, ownerRole: e.target.value }))} placeholder="e.g. Principal Structural Engineer" />
                </label>
              </div>
              <label>
                Profile bio
                <textarea rows="3" value={profile.ownerBio} onChange={(e) => setProfile((p) => ({ ...p, ownerBio: e.target.value }))} placeholder="Short engineering biography or firm overview..." />
              </label>
              <div className="owner-upload-box">
                <label>
                  Profile photo URL
                  <input value={profile.ownerPhotoUrl} onChange={(e) => setProfile((p) => ({ ...p, ownerPhotoUrl: e.target.value }))} placeholder="/uploads/... or https://..." />
                </label>
                <label className="owner-upload-btn">
                  <ImagePlus size={15} />
                  <span>{uploadingField === 'ownerPhotoUrl' ? 'Uploading…' : 'Upload profile photo'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    hidden
                    disabled={uploadingField === 'ownerPhotoUrl'}
                    onChange={(e) => handleImageUpload(e.target.files?.[0], 'ownerPhotoUrl')}
                  />
                </label>
                {profile.ownerPhotoUrl && <img className="owner-preview-img" src={profile.ownerPhotoUrl} alt="Owner preview" />}
              </div>

              <h3>Hero & Contact Settings</h3>
              <div className="form-grid">
                <label>
                  Hero eyebrow
                  <input value={profile.heroEyebrow} onChange={(e) => setProfile((p) => ({ ...p, heroEyebrow: e.target.value }))} />
                </label>
                <label>
                  Contact / Enquiry email
                  <input type="email" value={profile.contactEmail} onChange={(e) => setProfile((p) => ({ ...p, contactEmail: e.target.value }))} />
                </label>
                <label>
                  Hero headline
                  <input value={profile.heroTitle} onChange={(e) => setProfile((p) => ({ ...p, heroTitle: e.target.value }))} />
                </label>
                <label>
                  Hero headline highlight
                  <input value={profile.heroTitleHighlight} onChange={(e) => setProfile((p) => ({ ...p, heroTitleHighlight: e.target.value }))} />
                </label>
              </div>
              <label>
                Hero description
                <textarea rows="3" value={profile.heroDescription} onChange={(e) => setProfile((p) => ({ ...p, heroDescription: e.target.value }))} />
              </label>

              <div className="owner-upload-box">
                <label>
                  Hero picture URL (optional — replaces SVG blueprint)
                  <input value={profile.heroImageUrl} onChange={(e) => setProfile((p) => ({ ...p, heroImageUrl: e.target.value }))} placeholder="Leave blank to keep the blueprint graphic" />
                </label>
                <label className="owner-upload-btn">
                  <ImagePlus size={15} />
                  <span>{uploadingField === 'heroImageUrl' ? 'Uploading…' : 'Upload hero picture'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    hidden
                    disabled={uploadingField === 'heroImageUrl'}
                    onChange={(e) => handleImageUpload(e.target.files?.[0], 'heroImageUrl')}
                  />
                </label>
                {profile.heroImageUrl && <img className="owner-preview-img" src={profile.heroImageUrl} alt="Hero preview" />}
              </div>

              <div className="form-grid">
                <label>
                  Contact heading
                  <input value={profile.contactHeading} onChange={(e) => setProfile((p) => ({ ...p, contactHeading: e.target.value }))} />
                </label>
                <label>
                  Footer subtitle
                  <input value={profile.footerCopy} onChange={(e) => setProfile((p) => ({ ...p, footerCopy: e.target.value }))} />
                </label>
              </div>
              <label>
                Contact description
                <textarea rows="2" value={profile.contactDescription} onChange={(e) => setProfile((p) => ({ ...p, contactDescription: e.target.value }))} />
              </label>

              <button className="btn btn-dark form-submit" type="submit" disabled={profileBusy}>
                {profileBusy ? <LoaderCircle className="spin" size={15} /> : 'Save Profile & Page Changes'}
              </button>
            </form>
          </section>
        )}

        {tab === 'enquiries' && (
          <section className="owner-card">
            <div className="owner-card-head">
              <h2>Submitted Enquiries ({enquiries.length})</h2>
              <form
                action={`https://formsubmit.co/${encodeURIComponent(profile.contactEmail || 'ahmedbahaa948@gmail.com')}`}
                method="POST"
                target="_blank"
              >
                <input type="hidden" name="name" value="RK Designs Activation Check" />
                <input type="hidden" name="email" value={profile.contactEmail || 'ahmedbahaa948@gmail.com'} />
                <input type="hidden" name="message" value="One-time FormSubmit activation trigger from RK Designs Owner Portal." />
                <button type="submit" className="btn btn-outline">
                  Activate FormSubmit ({profile.contactEmail || 'ahmedbahaa948@gmail.com'}) ↗
                </button>
              </form>
            </div>
            <p className="owner-muted">
              All enquiries are saved in MongoDB here. If FormSubmit emails aren&apos;t arriving in <code>{profile.contactEmail || 'ahmedbahaa948@gmail.com'}</code> yet, click <strong>Activate FormSubmit</strong> above (complete any prompt on FormSubmit&apos;s page), then check Gmail <strong>Inbox / Spam / All Mail</strong> for FormSubmit&apos;s <strong>Activate Form</strong> link.
            </p>
            <div className="owner-list">
              {enquiries.map((enquiry) => (
                <article className="owner-enquiry-item" key={enquiry._id}>
                  <div className="owner-enquiry-head">
                    <div>
                      <strong>{enquiry.name}</strong> · <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
                      {enquiry.company && <span> · {enquiry.company}</span>}
                    </div>
                    <small>{new Date(enquiry.createdAt).toLocaleString()}</small>
                  </div>
                  {enquiry.service && <div className="owner-enquiry-service">{enquiry.service}</div>}
                  <p>{enquiry.message}</p>
                  <div className="owner-enquiry-actions">
                    <select value={enquiry.status} onChange={(e) => handleEnquiryStatus(enquiry._id, e.target.value)}>
                      <option value="new">New</option>
                      <option value="in-progress">In progress</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button type="button" className="btn btn-outline" onClick={() => handleDeleteEnquiry(enquiry._id)}>
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </article>
              ))}
              {enquiries.length === 0 && <p className="owner-muted">No enquiries submitted yet.</p>}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
