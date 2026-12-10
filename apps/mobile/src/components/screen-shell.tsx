import type { PropsWithChildren, ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { brand } from '@/theme/brand';
import type { FlowStep } from './progress-bar';
import { ScreenHeader } from './screen-header';

type ScreenShellProps = PropsWithChildren<{
  cancelable?: boolean;
  eyebrow?: string;
  footer?: ReactNode;
  inTabs?: boolean;
  progress?: FlowStep;
  showBack?: boolean;
  subtitle?: string;
  title: string;
}>;

export function ScreenShell({
  cancelable,
  children,
  eyebrow,
  footer,
  inTabs,
  progress,
  showBack,
  subtitle,
  title,
}: ScreenShellProps) {
  const insets = useSafeAreaInsets();
  const bottomInset = inTabs ? 0 : insets.bottom;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-background"
    >
      <View className="bg-background" style={{ height: insets.top }} />
      <ScrollView
        contentContainerStyle={{
          gap: brand.space.section,
          paddingBottom: footer ? 24 : 32 + bottomInset,
          paddingHorizontal: brand.space.gutter,
          paddingTop: inTabs ? 20 : 4,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          cancelable={cancelable}
          eyebrow={eyebrow}
          progress={progress}
          showBack={showBack}
          subtitle={subtitle}
          title={title}
        />
        {children}
      </ScrollView>
      {footer ? (
        <View
          className="gap-1 bg-background"
          style={{
            paddingBottom: 8 + bottomInset,
            paddingHorizontal: brand.space.gutter,
            paddingTop: 8,
          }}
        >
          {footer}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}
