import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { userApi } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Leaf, Mail, Lock, ArrowRight, Wind, Droplets, Sun } from 'lucide-react';

const Login = () => {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/projects');
    }
  }, [isAuthenticated, navigate]);

  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(6, 'Min 6 characters').required('Required')
  });

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setError('');
      try {
        const response = await userApi.login(values);
        await login(response.data, response.data.token);
        navigate('/projects');
      } catch (err) {
        setError(err.response?.data?.message || 'Login failed');
      } finally {
        setSubmitting(false);
      }
    }
  });

  const features = [
    { icon: Leaf, text: 'Sustainable Architecture' },
    { icon: Wind, text: 'Climate Intelligence' },
    { icon: Droplets, text: 'Water Conservation' },
    { icon: Sun, text: 'Energy Efficiency' },
  ];

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-neutral-950">
      <div className="absolute inset-0">
        <div className="absolute inset-0 gradient-mesh-dark opacity-50" />
        <motion.div
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(14, 165, 233, 0.15) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-center px-12">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="relative">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-ocean-500 flex items-center justify-center shadow-glow-emerald">
                <Leaf className="w-8 h-8 text-white" />
              </motion.div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-solar-400 rounded-full border-4 border-neutral-950 animate-pulse-glow" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-ocean-400 bg-clip-text text-transparent">ArchGreen</h1>
              <p className="text-neutral-400 text-sm">Climate Intelligence Platform</p>
            </div>
          </div>
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">Build a Sustainable Future</h2>
          <p className="text-xl text-neutral-300 mb-12">AI-powered green building certification platform</p>
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="flex items-center gap-3 p-4 rounded-xl glass">
                <div className="p-2 rounded-lg bg-emerald-500/20">
                  <feature.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-neutral-200 font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-ocean-500 flex items-center justify-center shadow-glow-emerald">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-ocean-400 bg-clip-text text-transparent">ArchGreen</h1>
          </div>

          <div className="card-premium p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">Welcome Back</h2>
              <p className="text-neutral-600 dark:text-neutral-400">Sign in to continue</p>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-xl bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800">
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </motion.div>
            )}

            <form onSubmit={formik.handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-neutral-400" />
                  </div>
                  <input type="email" className={`input pl-12 ${formik.touched.email && formik.errors.email ? 'border-red-500' : ''}`} placeholder="you@example.com" {...formik.getFieldProps('email')} />
                </div>
                {formik.touched.email && formik.errors.email && <p className="mt-2 text-sm text-red-600">{formik.errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-neutral-400" />
                  </div>
                  <input type="password" className={`input pl-12 ${formik.touched.password && formik.errors.password ? 'border-red-500' : ''}`} placeholder="••••••••" {...formik.getFieldProps('password')} />
                </div>
                {formik.touched.password && formik.errors.password && <p className="mt-2 text-sm text-red-600">{formik.errors.password}</p>}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input id="remember" type="checkbox" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-neutral-300 rounded" />
                  <label htmlFor="remember" className="ml-2 block text-sm text-neutral-700 dark:text-neutral-300">Remember me</label>
                </div>
                <Link to="/forgot-password" className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500">Forgot password?</Link>
              </div>

              <button type="submit" disabled={formik.isSubmitting} className="btn-primary w-full group">
                {formik.isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Don't have an account? <Link to="/register" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500">Create one</Link>
              </p>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-neutral-500">© 2026 ArchGreen. Powered by AI.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
