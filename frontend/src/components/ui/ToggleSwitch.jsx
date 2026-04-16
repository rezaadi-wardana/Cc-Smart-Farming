import { Switch } from '@/components/ui/switch'

function ToggleSwitch({ enabled, onChange }) {
  return (
    <Switch 
      checked={enabled} 
      onCheckedChange={onChange}
    />
  )
}

export default ToggleSwitch
