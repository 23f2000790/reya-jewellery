import { getProducts, getUsers, getOrders } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutGrid, ShoppingBag, Users } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const products = getProducts();
  const users = getUsers();
  const orders = getOrders();

  const stats = [
    {
      title: 'Total Products',
      count: products.length,
      icon: ShoppingBag,
      href: '/admin/products'
    },
    {
      title: 'Total Users',
      count: users.length,
      icon: Users,
      href: '/admin/users'
    },
    {
      title: 'Total Orders',
      count: orders.length,
      icon: LayoutGrid,
      href: '/admin/orders'
    }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link href={stat.href} key={stat.title}>
            <Card className="hover:bg-accent transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.count}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4">
             <Link href="/admin/products" className="underline text-sm text-blue-600 hover:text-blue-800">Manage Products</Link>
             <Link href="/admin/users" className="underline text-sm text-blue-600 hover:text-blue-800">View Users</Link>
             <Link href="/admin/orders" className="underline text-sm text-blue-600 hover:text-blue-800">View Orders</Link>
        </div>
      </div>
    </div>
  );
}
