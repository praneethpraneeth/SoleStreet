
import React from 'react';
import './MyOrders.css';

function MyOrders({ orders = [], onContinueShopping }) {
  return (
    <section className="my-orders-section">

      {/* BACK TO HOME */}
      <button
        onClick={onContinueShopping}
        style={{
          background: '#172337',
          color: 'white',
          border: 'none',
          padding: '11px 22px',
          borderRadius: '6px',
          fontWeight: '700',
          cursor: 'pointer',
          marginBottom: '25px',
        }}
      >
        ← BACK TO HOME
      </button>

      <h2>MY ORDERS</h2>

      <p className="orders-subtitle">
        Track and manage your SoleStreet purchases.
      </p>

      {/* EMPTY ORDERS */}
      {orders.length === 0 ? (
        <div className="no-orders">
          <h3>No orders yet!</h3>
          <p>Your placed orders will appear here.</p>

          <button onClick={onContinueShopping}>
            START SHOPPING
          </button>
        </div>
      ) : (

        /* ORDER LIST */
        <div className="orders-list">

          {orders.map((order) => (
            <div className="order-card" key={order.orderId}>

              {/* ORDER HEADER */}
              <div className="order-card-header">

                <div>
                  <span>ORDER PLACED</span>
                  <p>{order.orderDate}</p>
                </div>

                <div>
                  <span>ORDER ID</span>
                  <p>{order.orderId}</p>
                </div>

                <div>
                  <span>TOTAL</span>
                  <p>
                    ₹{(order.total || 0).toLocaleString('en-IN')}
                  </p>
                </div>

                <span className="order-status">
                  {order.status || 'Confirmed'}
                </span>

              </div>

              {/* ORDER BODY */}
              <div className="order-card-body">

                <h3>Ordered Products</h3>

                {order.items.map((item, index) => (
                  <div
                    className="ordered-product"
                    key={`${item.id}-${item.selectedSize ?? 'standard'}-${index}`}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="ordered-product-info">

                      <h3>{item.name}</h3>

                      <p>
                        Price: ₹{item.price.toLocaleString('en-IN')}
                      </p>

                      {item.selectedSize && (
                        <p>
                          Shoe Size: {item.selectedSize}
                        </p>
                      )}

                      <p>
                        Quantity: {item.quantity}
                      </p>

                      <strong>
                        ₹{(
                          item.price * item.quantity
                        ).toLocaleString('en-IN')}
                      </strong>

                    </div>

                  </div>
                ))}

                {/* DELIVERY INFORMATION */}
                {order.address && (
                  <div className="order-delivery-info">

                    <strong>DELIVERY ADDRESS</strong>

                    <p>{order.address.fullName}</p>

                    <p>{order.address.address}</p>

                    <p>
                      {order.address.city}, {order.address.state}
                      {' - '}{order.address.pincode}
                    </p>

                    <p>
                      Mobile: {order.address.mobile}
                    </p>

                    <p>
                      Payment: {order.paymentMethod || 'Cash on Delivery'}
                    </p>

                  </div>
                )}

                {/* ORDER TOTAL */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '18px 0',
                    marginTop: '15px',
                    borderTop: '1px solid #eeeeee',
                  }}
                >
                  <strong>Order Total</strong>

                  <strong style={{ color: '#c45500' }}>
                    ₹{(order.total || 0).toLocaleString('en-IN')}
                  </strong>
                </div>

              </div>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default MyOrders;
