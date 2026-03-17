'use client';

import { useEffect, useState } from 'react';
import { Trash2, Check, AlertCircle, Info, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { demoEmployees } from '@/lib/demo-data';

interface Notification {
  id: string;
  type: 'alert' | 'info' | 'warning' | 'update';
  title: string;
  message: string;
  employeeName: string;
  timestamp: string;
  read: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Generate notifications based on employee health data
    const generated: Notification[] = [];
    let id = 1;

    demoEmployees.forEach((emp) => {
      // High-risk alerts
      if (emp.riskLevel === 'high') {
        generated.push({
          id: `notif-${id++}`,
          type: 'alert',
          title: 'High Risk Alert',
          message: `${emp.name} has a high health risk score of ${emp.riskScore}. Immediate intervention recommended.`,
          employeeName: emp.name,
          timestamp: new Date(Date.now() - Math.random() * 86400000).toLocaleString(),
          read: false
        });
      }

      // Condition alerts
      if (emp.conditions.length > 0) {
        generated.push({
          id: `notif-${id++}`,
          type: 'alert',
          title: 'Health Condition Detected',
          message: `${emp.name} shows signs of: ${emp.conditions.join(', ')}`,
          employeeName: emp.name,
          timestamp: new Date(Date.now() - Math.random() * 172800000).toLocaleString(),
          read: Math.random() > 0.4
        });
      }

      // Activity level warnings
      if (emp.activityLevel === 'sedentary') {
        generated.push({
          id: `notif-${id++}`,
          type: 'warning',
          title: 'Low Activity Detected',
          message: `${emp.name} shows sedentary activity patterns. Movement program recommended.`,
          employeeName: emp.name,
          timestamp: new Date(Date.now() - Math.random() * 259200000).toLocaleString(),
          read: Math.random() > 0.5
        });
      }

      // Sleep alerts
      if (emp.sleepQuality < 5) {
        generated.push({
          id: `notif-${id++}`,
          type: 'warning',
          title: 'Poor Sleep Quality',
          message: `${emp.name} has poor sleep quality (${emp.sleepQuality}/10). Sleep coaching available.`,
          employeeName: emp.name,
          timestamp: new Date(Date.now() - Math.random() * 345600000).toLocaleString(),
          read: Math.random() > 0.6
        });
      }

      // Screening reminders
      const lastScreening = new Date(emp.lastScreening);
      const daysSinceScreening = Math.floor((Date.now() - lastScreening.getTime()) / (1000 * 60 * 60 * 24));
      if (daysSinceScreening > 30) {
        generated.push({
          id: `notif-${id++}`,
          type: 'info',
          title: 'Screening Reminder',
          message: `${emp.name}'s health screening is due for renewal (last completed ${daysSinceScreening} days ago).`,
          employeeName: emp.name,
          timestamp: new Date(Date.now() - Math.random() * 432000000).toLocaleString(),
          read: true
        });
      }

      // Improvement updates
      if (emp.riskLevel === 'low' && emp.dietScore > 75) {
        generated.push({
          id: `notif-${id++}`,
          type: 'update',
          title: 'Health Improvement',
          message: `${emp.name} continues to maintain excellent health metrics with a low risk score.`,
          employeeName: emp.name,
          timestamp: new Date(Date.now() - Math.random() * 604800000).toLocaleString(),
          read: true
        });
      }
    });

    // Add some general platform notifications
    generated.push(
      {
        id: `notif-${id++}`,
        type: 'info',
        title: 'Monthly Report Ready',
        message: 'Your February health analytics report is ready. Download it from the Reports section.',
        employeeName: 'System',
        timestamp: new Date(Date.now() - 7200000).toLocaleString(),
        read: false
      },
      {
        id: `notif-${id++}`,
        type: 'update',
        title: 'New Wellness Program',
        message: 'A new stress management workshop is available. Enroll now to help your team.',
        employeeName: 'System',
        timestamp: new Date(Date.now() - 86400000).toLocaleString(),
        read: false
      }
    );

    setNotifications(generated.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'update':
        return <TrendingUp className="w-5 h-5 text-blue-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-400" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getBgColor = (type: string, read: boolean) => {
    if (read) return 'bg-background';
    switch (type) {
      case 'alert':
        return 'bg-red-50 dark:bg-red-950/10';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-950/10';
      case 'update':
        return 'bg-blue-50 dark:bg-blue-950/10';
      case 'info':
        return 'bg-blue-50 dark:bg-blue-950/10';
      default:
        return 'bg-background';
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up'}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead}>
              <Check className="w-4 h-4 mr-2" />
              Mark all as read
            </Button>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">All caught up</h3>
                <p className="text-muted-foreground">You have no notifications</p>
              </CardContent>
            </Card>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`border border-border rounded-lg p-4 transition-all ${getBgColor(
                  notification.type,
                  notification.read
                )}`}
              >
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 pt-1">{getIcon(notification.type)}</div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{notification.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                          {notification.employeeName !== 'System' && (
                            <span className="text-xs text-muted-foreground">
                              Employee: {notification.employeeName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-start gap-2 flex-shrink-0">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteNotification(notification.id)}
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
