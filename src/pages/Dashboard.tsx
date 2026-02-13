import { FC, useState } from 'react';
import { Table, Tag, Button, Modal, Form, Input, Select, InputNumber, message, Card, Statistic, Popconfirm, FormInstance } from 'antd';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addService, removeService, updateService, Service } from '../store/servicesSlice';
import { updateBookingStatus, removeBooking, Booking } from '../store/bookingsSlice';
import { Calendar, DollarSign, Users, Scissors, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

type TabKey = 'overview' | 'bookings' | 'services';

interface ServiceFormValues {
  name: string;
  description: string;
  category: string;
  price: number;
  duration: string;
}

interface StatItem {
  icon: React.ReactNode;
  title: string;
  value: number | string;
}

interface TabItem {
  key: TabKey;
  label: string;
}

const Dashboard: FC = () => {
  const dispatch = useAppDispatch();
  const services = useAppSelector((state) => state.services.items);
  const bookings = useAppSelector((state) => state.bookings.items);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [serviceModal, setServiceModal] = useState<boolean>(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [form] = Form.useForm<ServiceFormValues>();

  const stats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
    totalRevenue: bookings.filter(b => b.status === 'completed').length * 100,
    totalServices: services.length,
  };

  const statusColor: Record<string, string> = {
    pending: 'orange',
    confirmed: 'blue',
    completed: 'green',
    cancelled: 'red',
  };

  const handleDeleteBooking = (id: string): void => {
    dispatch(removeBooking(id));
  };

  const handleConfirmBooking = (id: string): void => {
    dispatch(updateBookingStatus({ id, status: 'confirmed' }));
  };

  const handleCompleteBooking = (id: string): void => {
    dispatch(updateBookingStatus({ id, status: 'completed' }));
  };

  const bookingColumns = [
    { title: 'Customer', dataIndex: 'customerName', key: 'customerName' },
    { title: 'Service', dataIndex: 'service', key: 'service' },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    { title: 'Time', dataIndex: 'time', key: 'time' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: Booking['status']) => <Tag color={statusColor[status]}>{status.toUpperCase()}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: Booking) => (
        <div className="flex gap-2 flex-wrap">
          {record.status === 'pending' && (
            <Button size="small" type="primary" className="!bg-primary !border-primary" onClick={() => handleConfirmBooking(record.id)}>
              Confirm
            </Button>
          )}
          {record.status === 'confirmed' && (
            <Button size="small" onClick={() => handleCompleteBooking(record.id)}>
              Complete
            </Button>
          )}
          <Popconfirm title="Delete this booking?" onConfirm={() => handleDeleteBooking(record.id)}>
            <Button size="small" danger>Delete</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  const handleDeleteService = (id: string): void => {
    dispatch(removeService(id));
  };

  const handleEditService = (record: Service): void => {
    setEditingService(record);
    form.setFieldsValue(record);
    setServiceModal(true);
  };

  const serviceColumns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Category', dataIndex: 'category', key: 'category', render: (cat: string) => <Tag color="pink">{cat}</Tag> },
    { title: 'Price', dataIndex: 'price', key: 'price', render: (p: number) => `$${p}` },
    { title: 'Duration', dataIndex: 'duration', key: 'duration' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: Service) => (
        <div className="flex gap-2">
          <Button size="small" onClick={() => handleEditService(record)}>
            Edit
          </Button>
          <Popconfirm title="Delete this service?" onConfirm={() => handleDeleteService(record.id)}>
            <Button size="small" danger>Delete</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  const handleServiceSubmit = (values: ServiceFormValues): void => {
    if (editingService) {
      dispatch(updateService({ ...editingService, ...values }));
      message.success('Service updated!');
    } else {
      dispatch(addService({ id: Date.now().toString(), ...values, image: '✨' }));
      message.success('Service added!');
    }
    setServiceModal(false);
    setEditingService(null);
    form.resetFields();
  };

  const handleOpenServiceModal = (): void => {
    setEditingService(null);
    form.resetFields();
    setServiceModal(true);
  };

  const handleCloseServiceModal = (): void => {
    setServiceModal(false);
    setEditingService(null);
    form.resetFields();
  };

  const tabs: TabItem[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'bookings', label: 'Bookings' },
    { key: 'services', label: 'Services' },
  ];

  const statItems: StatItem[] = [
    { icon: <Calendar className="h-6 w-6 text-primary" />, title: 'Total Bookings', value: stats.totalBookings },
    { icon: <Users className="h-6 w-6 text-gold" />, title: 'Pending', value: stats.pendingBookings },
    { icon: <DollarSign className="h-6 w-6 text-green-500" />, title: 'Revenue', value: `$${stats.totalRevenue}` },
    { icon: <Scissors className="h-6 w-6 text-primary" />, title: 'Services', value: stats.totalServices },
  ];

  return (
    <div className="section-padding bg-secondary min-h-screen">
      <div className="container mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8"
        >
          Dashboard
        </motion.h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:bg-muted border border-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statItems.map((stat, i) => (
              <Card key={i} className="!border-border">
                <div className="flex items-center gap-3">
                  {stat.icon}
                  <Statistic title={stat.title} value={stat.value} className="!mb-0" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Bookings */}
        {activeTab === 'bookings' && (
          <Card className="!border-border">
            <Table
              dataSource={bookings}
              columns={bookingColumns}
              rowKey="id"
              pagination={{ pageSize: 5 }}
              scroll={{ x: 700 }}
            />
          </Card>
        )}

        {/* Services */}
        {activeTab === 'services' && (
          <>
            <div className="mb-4">
              <Button
                type="primary"
                icon={<Plus className="h-4 w-4" />}
                className="!bg-primary !border-primary !rounded-full"
                onClick={handleOpenServiceModal}
              >
                Add Service
              </Button>
            </div>
            <Card className="!border-border">
              <Table
                dataSource={services}
                columns={serviceColumns}
                rowKey="id"
                pagination={{ pageSize: 5 }}
                scroll={{ x: 600 }}
              />
            </Card>
          </>
        )}

        {/* Service Modal */}
        <Modal
          title={editingService ? 'Edit Service' : 'Add Service'}
          open={serviceModal}
          onCancel={handleCloseServiceModal}
          footer={null}
        >
          <Form<ServiceFormValues> form={form} layout="vertical" onFinish={handleServiceSubmit}>
            <Form.Item name="name" label="Service Name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="description" label="Description" rules={[{ required: true }]}>
              <Input.TextArea rows={2} />
            </Form.Item>
            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
              <Select>
                {['Hair', 'Facial', 'Nails', 'Makeup', 'Massage', 'Waxing'].map((c) => (
                  <Select.Option key={c} value={c}>{c}</Select.Option>
                ))}
              </Select>
            </Form.Item>
            <div className="grid grid-cols-2 gap-4">
              <Form.Item name="price" label="Price ($)" rules={[{ required: true }]}>
                <InputNumber min={1} className="!w-full" />
              </Form.Item>
              <Form.Item name="duration" label="Duration" rules={[{ required: true }]}>
                <Input placeholder="e.g. 60 min" />
              </Form.Item>
            </div>
            <Button type="primary" htmlType="submit" className="!bg-primary !border-primary w-full !rounded-full">
              {editingService ? 'Update' : 'Add'} Service
            </Button>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default Dashboard;
