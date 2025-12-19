import { Checkbox } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

interface TaskCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function TaskCheckbox({ checked, onChange, disabled = false }: TaskCheckboxProps) {
  return (
    <Checkbox
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      disabled={disabled}
      icon={<RadioButtonUncheckedIcon />}
      checkedIcon={<CheckCircleIcon />}
      sx={{
        color: 'text.secondary',
        '&.Mui-checked': {
          color: 'success.main',
        },
        '&:hover': {
          bgcolor: (theme) => `${theme.palette.success.main}15`,
        },
        transition: 'all 0.2s ease',
      }}
    />
  );
}
