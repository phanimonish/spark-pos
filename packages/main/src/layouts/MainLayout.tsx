import { FC, useState } from 'react';
import { Icon } from '@iconify/react';

const MainLayout: FC = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [customerCollapsed, setCustomerCollapsed] = useState(false);
  const [employeeCollapsed, setEmployeeCollapsed] = useState(false);

  // Menu items organized by sections
  const actionsItems = [
    { id: 'dashboard', name: 'Dashboard', icon: 'solar:home-line-duotone' },
    { id: 'checkout', name: 'Checkout', icon: 'solar:cart-5-line-duotone' },
    { id: 'appointments', name: 'Appointments', icon: 'solar:calendar-line-duotone' },
    { id: 'attendance', name: 'Attendance', icon: 'solar:users-group-line-duotone' },
  ];

  const componentsItems = [
    { id: 'frontpages', name: 'Front Pages', icon: 'solar:home-angle-linear' },
    { id: 'apps', name: 'Apps', icon: 'solar:layers-line-duotone' },
    { id: 'forms', name: 'Forms', icon: 'solar:document-linear' },
    { id: 'charts', name: 'Charts', icon: 'solar:graph-up-linear' },
    { id: 'ui', name: 'UI Components', icon: 'solar:palette-round-line-duotone' },
    { id: 'widgets', name: 'Widgets', icon: 'solar:widget-line-duotone' },
  ];

  const renderMenuItems = (items: typeof actionsItems) => (
    <nav className="space-y-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setActivePage(item.id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
            activePage === item.id
              ? 'bg-blue-100 text-blue-600'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Icon 
            icon={item.icon} 
            className={`text-xl flex-shrink-0 ${
              activePage === item.id 
                ? 'text-blue-600' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`}
          />
          <span className={`text-sm font-medium ${activePage === item.id ? 'font-semibold' : ''}`}>
            {item.name}
          </span>
        </button>
      ))}
    </nav>
  );

  return (
    <div className="flex w-full min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200 overflow-y-auto">
        {/* Logo Area */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Icon icon="solar:layers-line-duotone" className="text-3xl text-blue-600" />
            <h1 className="text-2xl font-bold text-blue-600">MatDash</h1>
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4">
          {/* First Section - Actions */}
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4 px-4">
            Actions
          </h2>
          {renderMenuItems(actionsItems)}

          {/* Second Section - Components */}
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mt-8 mb-4 px-4">
            Components
          </h2>
          {renderMenuItems(componentsItems)}
        </div>
      </div>
      <div className="flex flex-col flex-1">
        {/* Top Header/Navbar */}
        <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="px-8 py-4 flex items-center justify-between">
            <div className="flex items-center flex-1 max-w-md">
              <div className="relative w-full">
                <Icon 
                  icon="solar:magnifer-line-duotone" 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl"
                />
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-6 ml-8">
              <button className="text-gray-600 hover:text-gray-900 transition">
                <Icon icon="solar:bell-line-duotone" className="text-2xl" />
              </button>
              <button className="text-gray-600 hover:text-gray-900 transition">
                <Icon icon="solar:settings-line-duotone" className="text-2xl" />
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-bold hover:shadow-lg transition cursor-pointer">
                U
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-8 overflow-auto">
          <div className="bg-white rounded-lg shadow p-8">
            {activePage === 'dashboard' && (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <Icon icon="solar:home-line-duotone" className="text-4xl text-blue-600" />
                  <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Main analytics dashboard with key metrics and insights.
                </p>
                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                    <Icon icon="solar:trending-up-line-duotone" className="text-4xl mb-3" />
                    <h3 className="text-xl font-semibold mb-2">Total Revenue</h3>
                    <p className="text-3xl font-bold">$12,345</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
                    <Icon icon="solar:users-group-line-duotone" className="text-4xl mb-3" />
                    <h3 className="text-xl font-semibold mb-2">Active Users</h3>
                    <p className="text-3xl font-bold">2,543</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
                    <Icon icon="solar:cart-5-line-duotone" className="text-4xl mb-3" />
                    <h3 className="text-xl font-semibold mb-2">Orders</h3>
                    <p className="text-3xl font-bold">1,234</p>
                  </div>
                </div>
              </>
            )}

            {activePage === 'checkout' && (
              <>
                <div className="flex items-center gap-3 mb-8">
                  <Icon icon="solar:cart-5-line-duotone" className="text-4xl text-green-600" />
                  <h1 className="text-4xl font-bold text-gray-900">Checkout</h1>
                </div>

                <div className="grid grid-cols-3 gap-8">
                  {/* Left Column - Selection Cards */}
                  <div className="col-span-2 space-y-6">
                    {/* Customer Selection */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <button 
                          onClick={() => setCustomerCollapsed(!customerCollapsed)}
                          className="flex items-center gap-2 flex-1"
                        >
                          <Icon 
                            icon={customerCollapsed ? "solar:chevron-right-line-duotone" : "solar:chevron-down-line-duotone"} 
                            className="text-xl text-gray-600" 
                          />
                          <Icon icon="solar:user-line-duotone" className="text-2xl text-blue-600" />
                          <h3 className="text-xl font-semibold text-gray-900">Customer</h3>
                          {customerCollapsed && <span className="text-sm text-gray-500 ml-auto">No customer selected</span>}
                        </button>
                        {!customerCollapsed && (
                          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
                            <Icon icon="solar:add-circle-line-duotone" className="text-lg" />
                            Add
                          </button>
                        )}
                      </div>
                      {!customerCollapsed && (
                        <>
                          <div className="relative mb-4">
                            <Icon icon="solar:magnifer-line-duotone" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                            <input
                              type="text"
                              placeholder="Search customer..."
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div className="p-4">
                            <p className="text-gray-500 text-center py-8">No customer selected</p>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Icon icon="solar:box-line-duotone" className="text-2xl text-green-600" />
                          <h3 className="text-xl font-semibold text-gray-900">Services</h3>
                        </div>
                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2">
                          <Icon icon="solar:add-circle-line-duotone" className="text-lg" />
                          Add
                        </button>
                      </div>
                      <div className="relative mb-4">
                        <Icon icon="solar:magnifer-line-duotone" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                        <input
                          type="text"
                          placeholder="Search service..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-gray-500 text-center py-8">No services added</p>
                      </div>
                    </div>

                    {/* Employee Selection */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <button 
                          onClick={() => setEmployeeCollapsed(!employeeCollapsed)}
                          className="flex items-center gap-2 flex-1"
                        >
                          <Icon 
                            icon={employeeCollapsed ? "solar:chevron-right-line-duotone" : "solar:chevron-down-line-duotone"} 
                            className="text-xl text-gray-600" 
                          />
                          <Icon icon="solar:users-group-line-duotone" className="text-2xl text-purple-600" />
                          <h3 className="text-xl font-semibold text-gray-900">Employee</h3>
                          {employeeCollapsed && <span className="text-sm text-gray-500 ml-auto">No employee selected</span>}
                        </button>
                        {!employeeCollapsed && (
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition flex items-center gap-2">
                            <Icon icon="solar:add-circle-line-duotone" className="text-lg" />
                            Add
                          </button>
                        )}
                      </div>
                      {!employeeCollapsed && (
                        <>
                          <div className="relative mb-4">
                            <Icon icon="solar:magnifer-line-duotone" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                            <input
                              type="text"
                              placeholder="Search employee..."
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                          </div>
                          <div className="p-4">
                            <p className="text-gray-500 text-center py-8">No employee selected</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Column - Bill Summary */}
                  <div className="col-span-1">
                    <div className="p-6 sticky top-24">
                      <div className="flex items-center gap-2 mb-6">
                        <Icon icon="solar:document-line-duotone" className="text-2xl text-blue-600" />
                        <h3 className="text-xl font-semibold text-gray-900">Bill Summary</h3>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4">
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="font-semibold text-gray-900">$0.00</span>
                          </div>
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Tax (10%):</span>
                            <span className="font-semibold text-gray-900">$0.00</span>
                          </div>
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Discount:</span>
                            <span className="font-semibold text-gray-900">$0.00</span>
                          </div>
                          <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between">
                              <span className="text-lg font-semibold text-gray-900">Total:</span>
                              <span className="text-2xl font-bold text-blue-600">$0.00</span>
                            </div>
                          </div>
                        </div>

                        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2">
                          <Icon icon="solar:card-line-duotone" className="text-xl" />
                          Process Payment
                        </button>

                        <button className="w-full bg-gray-200 text-gray-900 py-2 rounded-lg hover:bg-gray-300 transition font-semibold flex items-center justify-center gap-2">
                          <Icon icon="solar:refresh-line-duotone" className="text-xl" />
                          Clear
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activePage === 'appointments' && (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <Icon icon="solar:calendar-line-duotone" className="text-4xl text-purple-600" />
                  <h1 className="text-4xl font-bold text-gray-900">Appointments</h1>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Schedule and manage appointments.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <p className="text-gray-600">Add your appointments content here</p>
                </div>
              </>
            )}

            {activePage === 'attendance' && (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <Icon icon="solar:users-group-line-duotone" className="text-4xl text-orange-600" />
                  <h1 className="text-4xl font-bold text-gray-900">Attendance</h1>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Track and manage attendance records.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <p className="text-gray-600">Add your attendance content here</p>
                </div>
              </>
            )}

            {!['dashboard', 'checkout', 'appointments', 'attendance'].includes(activePage) && (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <Icon icon={[...actionsItems, ...componentsItems].find(item => item.id === activePage)?.icon || 'solar:layers-line-duotone'} className="text-4xl text-indigo-600" />
                  <h1 className="text-4xl font-bold text-gray-900">
                    {[...actionsItems, ...componentsItems].find(item => item.id === activePage)?.name}
                  </h1>
                </div>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-8">
                  <div className="flex items-start gap-4">
                    <Icon icon="solar:info-circle-line-duotone" className="text-3xl text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Add Content</h3>
                      <p className="text-gray-600">
                        This is a placeholder for <strong>{[...actionsItems, ...componentsItems].find(item => item.id === activePage)?.name}</strong>. 
                        Add your custom content and components here.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
