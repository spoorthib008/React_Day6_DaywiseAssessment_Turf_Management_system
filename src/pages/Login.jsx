import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { findUserByEmail } from '../services/ApiService';
import { useNavigate, Link } from 'react-router-dom';

const schema = Yup.object({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().required('Required'),
});

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="container py-4" style={{maxWidth: 420}}>
      <h3 className="mb-3">Login</h3>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={schema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const { data } = await findUserByEmail(values.email);
            const user = data[0];
            if (user && user.password === values.password) {
              localStorage.setItem('user', JSON.stringify(user));
              if (user.role === 'admin') navigate('/admin');
              else navigate('/user');
            } else {
              alert('Invalid credentials');
            }
          } catch (e) {
            alert('Login failed');
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form>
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
            <button disabled={isSubmitting} type="submit" className="btn btn-primary w-100">Login</button>
          </Form>
        )}
      </Formik>

      <p className="mt-3 small">No account? <Link to="/register">Register</Link></p>
    </div>
  );
}
