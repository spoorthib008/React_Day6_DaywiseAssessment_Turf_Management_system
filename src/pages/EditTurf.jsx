import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTurf, updateTurf } from '../services/ApiService';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AdminNavbar from '../components/AdminNavbar';

const schema = Yup.object({
  title: Yup.string().required('Required'),
  location: Yup.string().required('Required'),
  price: Yup.number().min(0).required('Required'),
  description: Yup.string().required('Required'),
});

export default function EditTurf() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState({ title: '', location: '', price: 0, description: '' });

  useEffect(() => {
    fetchTurf(id).then(({data}) => setInitial({ title: data.title, location: data.location, price: data.price, description: data.description }));
  }, [id]);

  return (
    <div className="container">
      <AdminNavbar />
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Edit Turf #{id}</h5>
          <Formik
            enableReinitialize
            initialValues={initial}
            validationSchema={schema}
            onSubmit={async (values) => {
              await updateTurf(id, values);
              alert('Updated');
              navigate('/admin/turfs');
            }}
          >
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
              <button className="btn btn-primary">Save</button>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
}
