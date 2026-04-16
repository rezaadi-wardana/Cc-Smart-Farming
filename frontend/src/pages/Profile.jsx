import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, User, Phone, Mail, Lock, Pencil } from 'lucide-react'
import { userService } from '@/services/api'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function Profile() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    avatar_url: null,
  })
  const [loading, setLoading] = useState(true)
  const [editDialog, setEditDialog] = useState({ open: false, field: '', value: '' })
  const [passwordDialog, setPasswordDialog] = useState({ open: false, currentPassword: '', newPassword: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await userService.getCurrent()
      setUser(response.data.data)
    } catch (error) {
      console.error('Error fetching user:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEditOpen = (field, value) => {
    setEditDialog({ open: true, field, value: value || '' })
  }

  const handleEditSave = async () => {
    setSaving(true)
    try {
      const updateData = { [editDialog.field]: editDialog.value }
      const response = await userService.update(updateData)
      setUser(response.data.data)
      setEditDialog({ open: false, field: '', value: '' })
    } catch (error) {
      console.error('Error updating user:', error)
      alert('Gagal menyimpan perubahan')
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordSave = async () => {
    if (!passwordDialog.currentPassword || !passwordDialog.newPassword) {
      alert('Mohon isi semua field')
      return
    }
    setSaving(true)
    try {
      await userService.updatePassword({
        current_password: passwordDialog.currentPassword,
        new_password: passwordDialog.newPassword,
      })
      setPasswordDialog({ open: false, currentPassword: '', newPassword: '' })
      alert('Password berhasil diubah')
    } catch (error) {
      console.error('Error updating password:', error)
      alert(error.response?.data?.message || 'Gagal mengubah password')
    } finally {
      setSaving(false)
    }
  }

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const compressImage = (file, maxWidth = 400, quality = 0.7) => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement('canvas')
          let width = img.width
          let height = img.height

          if (width > maxWidth) {
            height = (height * maxWidth) / width
            width = maxWidth
          }

          canvas.width = width
          canvas.height = height

          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, width, height)

          const compressedBase64 = canvas.toDataURL('image/jpeg', quality)
          resolve(compressedBase64)
        }
        img.src = e.target?.result
      }
      reader.readAsDataURL(file)
    })
  }

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const compressedBase64 = await compressImage(file)
      const response = await userService.update({ avatar_url: compressedBase64 })
      setUser(response.data.data)
    } catch (error) {
      console.error('Error updating avatar:', error)
      alert('Gagal mengubah foto profil')
    }
  }

  const getFieldLabel = (field) => {
    const labels = {
      name: 'Nama',
      email: 'Email',
      phone: 'Nomor Telepon',
    }
    return labels[field] || field
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    )
  }

  const profileItems = [
    { icon: User, label: 'Nama', value: user.name, field: 'name' },
    { icon: Phone, label: 'Nomor telepon', value: user.phone || '-', field: 'phone' },
    { icon: Mail, label: 'Email', value: user.email, field: 'email' },
    { icon: Lock, label: 'Kata Sandi', value: '•••••••••••••', field: 'password' },
  ]

  return (
    <div className="min-h-full bg-green-50 pb-24">
      <div className="p-5 flex flex-col gap-7">
        <div className="flex items-center gap-5">
          <button
            onClick={() => navigate('/settings')}
            className="w-10 h-10 flex items-center justify-center"
          >
            <ArrowLeft className="w-6 h-6 text-green-900" />
          </button>
          <h1 className="text-2xl font-semibold font-['Poppins'] text-black">Profil</h1>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-44 h-44 rounded-full overflow-hidden bg-neutral-200 flex items-center justify-center">
              {user.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-20 h-20 text-neutral-400" />
              )}
            </div>
            <button
              onClick={handleAvatarClick}
              className="absolute bottom-2 right-2 w-10 h-10 bg-green-900 rounded-full flex items-center justify-center shadow-lg"
            >
              <Camera className="w-5 h-5 text-white" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3.5">
          {profileItems.map((item) => (
            <button
              key={item.field}
              onClick={() =>
                item.field === 'password'
                  ? setPasswordDialog({ open: true, currentPassword: '', newPassword: '' })
                  : handleEditOpen(item.field, item.field === 'password' ? '' : user[item.field])
              }
              className="w-full px-2.5 py-3.5 bg-white rounded-3xl border border-neutral-400 flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-neutral-400/25 rounded-full flex items-center justify-center">
                <item.icon className="w-7 h-7 text-green-900" />
              </div>
              <div className="flex-1 text-left">
                <div className="text-black text-base font-semibold font-['Poppins']">
                  {item.label}
                </div>
                <div className="text-black text-xs font-normal font-['Poppins']">
                  {item.value}
                </div>
              </div>
              <Pencil  className="w-5 h-5 text-green-900" />
            </button>
          ))}
        </div>
      </div>

      <Dialog open={editDialog.open} onOpenChange={(open) => setEditDialog({ ...editDialog, open })}>
        <DialogContent className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle>Edit {getFieldLabel(editDialog.field)}</DialogTitle>
          </DialogHeader>
          <div className="mt-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="editValue">{getFieldLabel(editDialog.field)}</Label>
              <Input
                id="editValue"
                type={editDialog.field === 'email' ? 'email' : 'text'}
                value={editDialog.value}
                onChange={(e) => setEditDialog({ ...editDialog, value: e.target.value })}
                placeholder={`Masukkan ${getFieldLabel(editDialog.field).toLowerCase()}`}
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setEditDialog({ open: false, field: '', value: '' })}
                className="flex-1"
              >
                Batal
              </Button>
              <Button
                onClick={handleEditSave}
                disabled={saving}
                className="flex-1 bg-green-900 hover:bg-green-800"
              >
                {saving ? 'Menyimpan...' : 'Simpan'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={passwordDialog.open} onOpenChange={(open) => setPasswordDialog({ ...passwordDialog, open })}>
        <DialogContent className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle>Ubah Kata Sandi</DialogTitle>
          </DialogHeader>
          <div className="mt-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="currentPassword">Kata Sandi Saat Ini</Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwordDialog.currentPassword}
                onChange={(e) => setPasswordDialog({ ...passwordDialog, currentPassword: e.target.value })}
                placeholder="Masukkan kata sandi saat ini"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="newPassword">Kata Sandi Baru</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordDialog.newPassword}
                onChange={(e) => setPasswordDialog({ ...passwordDialog, newPassword: e.target.value })}
                placeholder="Masukkan kata sandi baru"
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setPasswordDialog({ open: false, currentPassword: '', newPassword: '' })}
                className="flex-1"
              >
                Batal
              </Button>
              <Button
                onClick={handlePasswordSave}
                disabled={saving}
                className="flex-1 bg-green-900 hover:bg-green-800"
              >
                {saving ? 'Menyimpan...' : 'Simpan'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Profile
