import { Link } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import useOrderStore from "../../stores/OrderStore";
import { formatPrice } from "../../utils/Pricing";

const Orders = () => {
  const orders = useOrderStore((state) => state.orders);

  return (
    <Container className="mb-20 mt-6">
      <Breadcrumbs current="Orders" />
      <h1 className="mb-6 text-[32px] font-bold text-black">My Orders</h1>
      {orders.length === 0 && (
        <p className="py-10 text-center">No orders yet. <Link to="/shop" className="underline">Start shopping</Link></p>
      )}
      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-[20px] border border-black/10 p-5">
            <div className="flex flex-wrap justify-between gap-2 font-bold text-black">
              <span>{order.id}</span>
              <span>{formatPrice(order.total)}</span>
            </div>
            <p className="text-sm text-neutral-500">{new Date(order.placedAt).toLocaleDateString()} · {order.name}, {order.address}</p>
            <ul className="mt-3 text-sm">
              {order.items.map((item) => (
                <li key={item.key}>{item.title} ({item.size}) × {item.count}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Orders;
