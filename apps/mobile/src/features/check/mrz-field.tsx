import { Text, TextInput, View } from 'react-native';
import { brand } from '@/theme/brand';

type MrzFieldProps = {
  error?: boolean;
  label: string;
  maxLength: number;
  numeric?: boolean;
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
};

export function MrzField({
  error,
  label,
  maxLength,
  numeric,
  onChange,
  placeholder,
  value,
}: MrzFieldProps) {
  return (
    <View className="gap-1.5">
      <Text className={brand.type.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize="characters"
        autoCorrect={false}
        className={`border bg-field px-4 font-mono text-[18px] text-field-foreground ${error ? 'border-danger' : 'border-field-border'}`}
        keyboardType={numeric ? 'number-pad' : 'default'}
        maxLength={maxLength}
        onChangeText={(text) => onChange(text.toUpperCase())}
        placeholder={placeholder}
        spellCheck={false}
        style={{ borderRadius: brand.radius.control, height: brand.touch.min }}
        value={value}
      />
    </View>
  );
}
