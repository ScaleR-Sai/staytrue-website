import { useNavigate } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Package, MapPin, User, LogOut } from 'lucide-react';

export function Account() {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-bebas text-4xl md:text-5xl tracking-wide">MY ACCOUNT</h1>
            <p className="text-[#0C0C0C]/70">Welcome back, {user.name}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>

        <Tabs defaultValue="orders" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="orders">
              <Package className="mr-2 h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="addresses">
              <MapPin className="mr-2 h-4 w-4" />
              Addresses
            </TabsTrigger>
            <TabsTrigger value="profile">
              <User className="mr-2 h-4 w-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <div className="bg-white p-8 rounded">
              <h2 className="font-bebas text-2xl mb-6 tracking-wide">ORDER HISTORY</h2>
              {user.orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-[#D9D9D9] mx-auto mb-4" />
                  <p className="text-[#0C0C0C]/70 mb-4">No orders yet</p>
                  <Button onClick={() => navigate('/shop')}>Start Shopping</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {user.orders.map(order => (
                    <div key={order.id} className="border border-[#0C0C0C]/10 p-6 rounded">
                      <div className="flex justify-between mb-4">
                        <div>
                          <p className="font-bebas text-lg">Order #{order.id}</p>
                          <p className="text-sm text-[#0C0C0C]/70">{order.date}</p>
                        </div>
                        <span className="text-sm px-3 py-1 bg-[#E6B325]/20 text-[#0C0C0C] rounded">
                          {order.status}
                        </span>
                      </div>
                      <p className="font-bebas text-xl">${order.total.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="addresses">
            <div className="bg-white p-8 rounded">
              <h2 className="font-bebas text-2xl mb-6 tracking-wide">SAVED ADDRESSES</h2>
              {user.addresses.length === 0 ? (
                <div className="text-center py-12">
                  <MapPin className="h-16 w-16 text-[#D9D9D9] mx-auto mb-4" />
                  <p className="text-[#0C0C0C]/70 mb-4">No saved addresses</p>
                  <Button>Add Address</Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {user.addresses.map(address => (
                    <div key={address.id} className="border border-[#0C0C0C]/10 p-6 rounded">
                      <p className="font-bebas mb-2">{address.name}</p>
                      <p className="text-sm text-[#0C0C0C]/70">
                        {address.street}<br />
                        {address.city}, {address.state} {address.zip}<br />
                        {address.country}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <div className="bg-white p-8 rounded">
              <h2 className="font-bebas text-2xl mb-6 tracking-wide">PROFILE INFORMATION</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-[#0C0C0C]/70">Name</label>
                  <p>{user.name}</p>
                </div>
                <div>
                  <label className="text-sm text-[#0C0C0C]/70">Email</label>
                  <p>{user.email}</p>
                </div>
                <Button variant="outline">Edit Profile</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default Account;
