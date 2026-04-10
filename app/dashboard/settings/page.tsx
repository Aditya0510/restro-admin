'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Header } from '@/components/dashboard/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Store, 
  QrCode, 
  CreditCard, 
  LogOut,
  Copy,
  ExternalLink,
  Check
} from 'lucide-react'

export default function SettingsPage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [copied, setCopied] = useState(false)
  
  const [settings, setSettings] = useState({
    restaurantName: user?.restaurantName || 'Spice Garden',
    razorpayKeyId: '',
    razorpayKeySecret: '',
  })

  const qrLink = `https://order.restaurant.app/${user?.id || 'demo'}`

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(qrLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const openOrderPage = () => {
    window.open(qrLink, '_blank', 'noopener,noreferrer')
  }

  const handleSave = () => {
    // In production, this would save to backend
    console.log('[v0] Settings saved:', settings)
  }

  return (
    <>
      <Header 
        title="Settings" 
        subtitle="Manage your restaurant settings"
      />
      
      <div className="flex-1 p-4 lg:p-6 space-y-6 max-w-2xl">
        {/* Restaurant Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Store className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>Restaurant Information</CardTitle>
                <CardDescription>Basic details about your restaurant</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="restaurantName">Restaurant Name</FieldLabel>
                <Input
                  id="restaurantName"
                  value={settings.restaurantName}
                  onChange={(e) => setSettings(prev => ({ ...prev, restaurantName: e.target.value }))}
                  className="h-11"
                />
              </Field>
            </FieldGroup>
            <Button onClick={handleSave} className="mt-4">Save Changes</Button>
          </CardContent>
        </Card>

        {/* QR Code Link */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <QrCode className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>QR Code Link</CardTitle>
                <CardDescription>Share this link with customers to order</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Input
                value={qrLink}
                readOnly
                className="h-11 bg-muted"
              />
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 shrink-0"
                onClick={copyToClipboard}
              >
                {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <Button variant="outline" className="gap-2" onClick={openOrderPage}>
              <ExternalLink className="h-4 w-4" />
              Open Order Page
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Backend API Endpoints</CardTitle>
            <CardDescription>Reference endpoints for payment and order flow</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="font-mono">POST /payment/create-order</p>
            <p className="font-mono">POST /payment/verify</p>
            <p className="font-mono">POST /orders</p>
            <p className="font-mono">GET /orders</p>
          </CardContent>
        </Card>

        {/* Payment Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div className="flex items-center gap-2">
                <CardTitle>Payment Settings</CardTitle>
                <Badge variant="secondary">Razorpay</Badge>
              </div>
            </div>
            <CardDescription>Configure your payment gateway</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="razorpayKeyId">Razorpay Key ID</FieldLabel>
                <Input
                  id="razorpayKeyId"
                  value={settings.razorpayKeyId}
                  onChange={(e) => setSettings(prev => ({ ...prev, razorpayKeyId: e.target.value }))}
                  placeholder="rzp_live_..."
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="razorpayKeySecret">Razorpay Key Secret</FieldLabel>
                <Input
                  id="razorpayKeySecret"
                  type="password"
                  value={settings.razorpayKeySecret}
                  onChange={(e) => setSettings(prev => ({ ...prev, razorpayKeySecret: e.target.value }))}
                  placeholder="Enter your secret key"
                  className="h-11"
                />
              </Field>
            </FieldGroup>
            <Button onClick={handleSave} className="mt-4">Save Payment Settings</Button>
          </CardContent>
        </Card>

        <Separator />

        {/* Logout */}
        <Card className="border-destructive/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Sign Out</h3>
                <p className="text-sm text-muted-foreground">
                  Logged in as {user?.email}
                </p>
              </div>
              <Button
                variant="destructive"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
