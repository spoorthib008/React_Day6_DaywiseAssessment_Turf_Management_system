import React, { useEffect, useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import { fetchTurfs, createTurf, updateTurf, deleteTurf, fetchTurf } from '../services/ApiService';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';

const schema = Yup.object({
  title: Yup.string().required('Required'),
  location: Yup.string().required('Required'),
  price: Yup.number().min(0).required('Required'),
  description: Yup.string().required('Required'),
});

export default function ManageTurfs() {
  const [turfs, setTurfs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [initial, setInitial] = useState({ title: '', location: '', price: 0, description: '' });

  const load = async () => {
    const { data } = await fetchTurfs();
    setTurfs(data);
  };
  useEffect(() => { load(); }, []);

  const onEdit = async (id) => {
    setEditingId(id);
    const { data } = await fetchTurf(id);
    setInitial({ title: data.title, location: data.location, price: data.price, description: data.description });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onDelete = async (id) => {
    if (confirm('Delete this turf?')) {
      await deleteTurf(id);
      load();
    }
  };

  return (
    <div className="container">
      <AdminNavbar />
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-3">{editingId ? 'Edit Turf' : 'Add Turf'}</h5>
              <Formik
                enableReinitialize
                initialValues={initial}
                validationSchema={schema}
                onSubmit={async (values, { resetForm }) => {
                  if (editingId) {
                    await updateTurf(editingId, values);
                    setEditingId(null);
                  } else {
                    await createTurf(values);
                  }
                  resetForm();
                  setInitial({ title: '', location: '', price: 0, description: '' });
                  load();
                }}
              >
                {({ isSubmitting }) => (
                  <Form>
                    <div className="mb-2">
                      <label className="form-label">Title</label>
                      <Field name="title" className="form-control" />
                      <div className="text-danger small"><ErrorMessage name="title" /></div>
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Location</label>
                      <Field name="location" className="form-control" />
                      <div className="text-danger small"><ErrorMessage name="location" /></div>
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Price (₹)</label>
                      <Field name="price" type="number" className="form-control" />
                      <div className="text-danger small"><ErrorMessage name="price" /></div>
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Description</label>
                      <Field as="textarea" name="description" className="form-control" rows="3" />
                      <div className="text-danger small"><ErrorMessage name="description" /></div>
                    </div>
                    <div className="d-flex gap-2">
                      <button type="submit" disabled={isSubmitting} className="btn btn-primary">{editingId ? 'Update' : 'Add'}</button>
                      {editingId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingId(null); setInitial({ title:'', location:'', price:0, description:''}); }}>Cancel</button>}
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-3">Turfs</h5>
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead><tr><th>#</th><th>Title</th><th>Location</th><th>Price</th><th>Actions</th></tr></thead>
                  <tbody>
                    {turfs.map(t => (
                      <tr key={t.id}>
                        <td>{t.id}</td>
                        <td>{t.title}</td>
                        <td>{t.location}</td>
                        <td>₹{t.price}</td>
                        <td className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(t.id)}>Edit</button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(t.id)}>Delete</button>
                          <Link className="btn btn-sm btn-outline-secondary" to={`/admin/turfs/${t.id}/edit`}>Open</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
