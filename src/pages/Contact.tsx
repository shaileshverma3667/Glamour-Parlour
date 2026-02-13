import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { Form, Input, Select, DatePicker, TimePicker, Button, message, FormInstance } from 'antd';
import { Phone, Mail, MapPin, Clock, LucideIcon } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addBooking } from '../store/bookingsSlice';
import type { Dayjs } from 'dayjs';

interface ContactFormValues {
  name: string;
  phone: string;
  service: string;
  date: Dayjs;
  time: Dayjs;
}

interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

const Contact: FC = () => {
  const [form] = Form.useForm<ContactFormValues>();
  const dispatch = useAppDispatch();
  const services = useAppSelector((state) => state.services.items);
  const [loading, setLoading] = useState<boolean>(false);

  const handleFinish = (values: ContactFormValues): void => {
    setLoading(true);
    setTimeout(() => {
      dispatch(addBooking({
        id: Date.now().toString(),
        customerName: values.name,
        phone: values.phone,
        service: values.service,
        date: values.date?.format('YYYY-MM-DD') || '',
        time: values.time?.format('h:mm A') || '',
        status: 'pending',
      }));
      message.success('Booking submitted successfully! We will contact you shortly.');
      form.resetFields();
      setLoading(false);
    }, 800);
  };

  const contactItems: ContactItem[] = [
    { icon: Phone, label: 'Phone', value: '(555) 123-4567' },
    { icon: Mail, label: 'Email', value: 'hello@glamourparlour.com' },
    { icon: MapPin, label: 'Address', value: '123 Beauty Lane, Suite 100, New York' },
    { icon: Clock, label: 'Hours', value: 'Mon-Sat: 9AM - 8PM, Sun: 10AM - 6PM' },
  ];

  return (
    <div>
      <section className="gradient-rose section-padding text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
        >
          Book an Appointment
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-lg mx-auto">
          Schedule your visit and let us take care of the rest
        </p>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Get In Touch</h2>
              <div className="space-y-5">
                {contactItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{item.label}</div>
                      <div className="text-sm text-muted-foreground">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-6">Book Now</h3>
              <Form<ContactFormValues> form={form} layout="vertical" onFinish={handleFinish}>
                <Form.Item name="name" label="Full Name" rules={[{ required: true, message: 'Please enter your name' }]}>
                  <Input size="large" placeholder="Your name" />
                </Form.Item>
                <Form.Item name="phone" label="Phone" rules={[{ required: true, message: 'Please enter your phone' }]}>
                  <Input size="large" placeholder="(555) 000-0000" />
                </Form.Item>
                <Form.Item name="service" label="Service" rules={[{ required: true, message: 'Please select a service' }]}>
                  <Select size="large" placeholder="Select a service">
                    {services.map((s) => (
                      <Select.Option key={s.id} value={s.name}>{s.name} - ${s.price}</Select.Option>
                    ))}
                  </Select>
                </Form.Item>
                <div className="grid grid-cols-2 gap-4">
                  <Form.Item name="date" label="Date" rules={[{ required: true, message: 'Pick a date' }]}>
                    <DatePicker size="large" className="w-full" />
                  </Form.Item>
                  <Form.Item name="time" label="Time" rules={[{ required: true, message: 'Pick a time' }]}>
                    <TimePicker size="large" className="w-full" format="h:mm A" use12Hours />
                  </Form.Item>
                </div>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={loading}
                    className="w-full !bg-primary !border-primary !text-primary-foreground hover:!opacity-90 !rounded-full !h-12 !font-semibold"
                  >
                    Submit Booking
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
