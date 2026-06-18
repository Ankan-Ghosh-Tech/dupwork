import './styles/app.css';
import { Route, Routes } from 'react-router-dom'
import Not_found from './pages/Error/404';
import Home from './pages/Main/Home';
import About from './pages/public/About';
import Pricing from './pages/Main/Pricing';
import Ourwork from './pages/Main/Ourwork';
import Careers from './pages/Main/Careers';
import Services from './pages/Main/Services';
import Solutions from './pages/Main/Solutions';
import Blog from './pages/Main/Blog';
import Cancellation_policy from './pages/public/Cancellation_policy';
import Contact from './pages/public/Contact';
import Data_Protection_Policy from './pages/public/Data_Protection_Policy';
import Disclaimer from './pages/public/Disclaimer';
import Privacy_policy from './pages/public/Privacy_policy';
import Login_page from './pages/auth/Login_page';
import SignUp_page from './pages/auth/SignUp_page';
import Forgot_password from './pages/auth/Forgot_password';
import Reset_password from './pages/auth/Reset_password';
import Profile_settings from './pages/auth/Profile_settings';
import Help from './pages/Support/Help';
import VerifyOTP from './pages/auth/Verify_otp';
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import AdminLayout from './layouts/AdminLayout';
//after user login or signup user not be able to visit the authentication related page.
import PublicRoute from './context/PublicRoute';
import PrivateRoute from './context/PrivateRoute';
import Logout from './pages/auth/Logout';
import LinkedInCallback from './components/auth/LinkedinSuccess';
import Client_serviceForm from './pages/Main/Client_serviceForm';
import ProjectDetails from './components/user/ProjectDetails';
import Projects from './components/user/Projects';
import Notifications_card from './components/user/Notifications_card';
import Requests from './components/user/Requests';
import User_dashbordLayout from './layouts/User_dashbordLayout';
import User_dashboard from './pages/Main/User_dashboard';
import ApplyJobs from './components/forms/ApplyJobs';
import AdminLogin from './pages/admin/AdminLogin';
import AdminProtectedRoute from './context/AdminProtectedRoute';
import Admin_controllCenter from './pages/admin/Admin_controllCenter';
import Admin_projectDashboard from './pages/admin/Admin_projectDashboard';
import All_team_members from './pages/admin/All_team_members';
import Admin_jobpost from './pages/admin/Admin_jobpost';
import Admin_carrier_consulting from './pages/admin/Admin_carrier_consulting';


// protected routes, so with-out login and signup user not able to visit this routes



const App = () => {
  return (
    <>
      <Routes>
        {/* Public layout */}
        <Route element={<PublicLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/careers' element={<Careers />} />
          <Route path='/our-work' element={<Ourwork />} />
          <Route path='/solutions' element={<Solutions />} />
          <Route path='/blogs' element={<Blog />} />
          <Route path='/about' element={<About />} />
          <Route path='/cancellation-policy' element={<Cancellation_policy />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/data-protection-policy' element={<Data_Protection_Policy />} />
          <Route path='/disclaimer' element={<Disclaimer />} />
          <Route path='/privacy-policy' element={<Privacy_policy />} />
          <Route path='/help-center' element={<Help />} />

          {/* not fot the page */}
          <Route path='*' element={<Not_found />} />
        </Route>

        {/* Authentication pages */}
        <Route element={<AuthLayout />}>

          <Route path='/login' element={
            <PublicRoute >
              <Login_page />
            </PublicRoute>
          } />

          <Route path='/signup' element={
            <PublicRoute>
              <SignUp_page />
            </PublicRoute>
          } />

          <Route path='/forgot-password' element={
            <PublicRoute>
              <Forgot_password />
            </PublicRoute>
          } />

          <Route path='/reset-password' element={
            <PublicRoute>
              <Reset_password />
            </PublicRoute>
          } />

          <Route path='/signup/new-account1223/otp/verify/verify-otp' element={
            <PublicRoute>
              <VerifyOTP />
            </PublicRoute>
          } />

          <Route path='/profile-settings' element={
            <PrivateRoute>
              <Profile_settings />
            </PrivateRoute>
          } />

          <Route path="/linkedin/callback" element={<LinkedInCallback />} />
          <Route path="/logout" element={<Logout />} />

        </Route>

        {/* Main All Private Route  */}
        <Route>
          <Route element={<PublicLayout />}>
            <Route path='/pricing' element={
              <PrivateRoute>
                <Pricing />
              </PrivateRoute>
            } />

            <Route path='/services' element={
              <PrivateRoute>
                <Services />
              </PrivateRoute>
            } />

            <Route path='/careers/jobs-post/apply/:jobid/:jobtitle' element={
              <PrivateRoute>
                <ApplyJobs />
              </PrivateRoute>
            } />

            <Route path='/services/client/request-from/:serviceName' element={
              <PrivateRoute>
                <Client_serviceForm />
              </PrivateRoute>
            } />

            {/* Authentication Route */}
          </Route>
        </Route>

        {/* User Dashboard layout */}
        <Route
          path="/user/dashboard"
          element={
            <PrivateRoute>
              <User_dashbordLayout />
            </PrivateRoute>
          }
        >

          <Route
            element={<User_dashboard />}
          >
            <Route
              index
              element={<Projects />}
            />

            <Route
              path="project/:requestNumber"
              element={<ProjectDetails />}
            />

            <Route
              path="requests"
              element={<Requests />}
            />

            <Route
              path="notifications"
              element={<Notifications_card />}
            />
          </Route>

        </Route>


        {/* ADMIN PART.  */}
        <Route path='databydupwork/admin/login' element={<AdminLogin />} />
        {/* Admin Dashboard.  */}
        <Route element={<AdminLayout />}>
          <Route path='/admin-user/dashboard/82an2531fuc8k-an/admin-user/dashboard' element={
            <AdminProtectedRoute>
              <Admin_controllCenter />
            </AdminProtectedRoute>
          } />
          <Route path='/admin-user/dashboard/82an2531fuc8k-an/admin-user/project-request' element={
            <AdminProtectedRoute>
              <Admin_projectDashboard />
            </AdminProtectedRoute>
          } />
          <Route path='/admin-user/dashboard/82an2531fuc8k-an/admin-user/team-members' element={
            <AdminProtectedRoute>
              <All_team_members />
            </AdminProtectedRoute>
          } />
          <Route path='/admin-user/dashboard/82an2531fuc8k-an/admin-user/posted-jobs' element={
            <AdminProtectedRoute>
              <Admin_jobpost />
            </AdminProtectedRoute>
          } />
          <Route path='/admin-user/dashboard/82an2531fuc8k-an/admin-user/carrier-consulting' element={
            <AdminProtectedRoute>
              <Admin_carrier_consulting />
            </AdminProtectedRoute>
          } />
        </Route>
      </Routes>
    </>
  )
}

export default App;