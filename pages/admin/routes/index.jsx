import ProtectedRoute from '@/components/auth/ProtectedRoute';
import RouteListPage from '@/screens/admin/RouteListPage';

// This section has nested /admin/routes/[id] pages. Render its index
// server-side to avoid a static file/directory collision in Amplify.
export async function getServerSideProps() {
  return { props: {} };
}

export default function Page() {
  return (
    <ProtectedRoute>
      <RouteListPage />
    </ProtectedRoute>
  );
}
