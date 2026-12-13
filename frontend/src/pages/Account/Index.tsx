import { Link, Navigate } from "react-router-dom";
import Container from "../../common/Container";
import useAuthStore from "../../stores/AuthStore";

const Account = () => {
  const { user, logout } = useAuthStore((state) => state);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <Container className="py-16 text-center">
      <h1 className="text-3xl font-extrabold text-black">Hi, {user.name}</h1>
      <p className="mt-2 text-neutral-500">{user.email}</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/orders" className="rounded-full bg-black px-8 py-3 text-white">My Orders</Link>
        <button type="button" onClick={logout} className="cursor-pointer rounded-full border border-black px-8 py-3 text-black">Log out</button>
      </div>
    </Container>
  );
};

export default Account;
