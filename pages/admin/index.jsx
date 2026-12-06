import ProtectedRoute from '@/components/auth/ProtectedRoute';
import AdminDashboard from '@/screens/AdminDashboard';

// Keep the protected admin landing page server-rendered. This avoids a
// static /admin.html file colliding with the /admin/* asset directory.
export async function getServerSideProps() {
  return { props: {} };
}

export default function Page() {
  return (
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  );
}
