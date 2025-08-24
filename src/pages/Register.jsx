import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { createUser } from '../services/ApiService';
import { useNavigate, Link } from 'react-router-dom';

const schema = Yup.object({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(4, 'Too short').required('Required'),
});

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="container py-4" style={{maxWidth: 480}}>
      <h3 className="mb-3">Create account</h3>

      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={schema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
            await createUser({ ...values, role: 'user' });
            alert('Registration successful! Please login.');
            resetForm();
            navigate('/login');
          } catch (e) {
            alert('Could not register. Try again.');
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <Field name="name" className="form-control" />
              <div className="text-danger small"><ErrorMessage name="name" /></div>
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <Field name="email" type="email" className="form-control" />
              <div className="text-danger small"><ErrorMessage name="email" /></div>
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <Field name="password" type="password" className="form-control" />
              <div className="text-danger small"><ErrorMessage name="password" /></div>
            </div>
            <button disabled={isSubmitting} type="submit" className="btn btn-primary w-100">Register</button>
          </Form>
        )}
      </Formik>

      <p className="mt-3 small">Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
