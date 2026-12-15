declare module "react-native" {
  import type * as React from "react";

  export interface ViewProps {
    id?: string;
    style?: unknown;
    children?: React.ReactNode;
    accessibilityRole?: string;
    accessibilityLabel?: string;
  }

  export interface TextProps {
    style?: unknown;
    children?: React.ReactNode;
    numberOfLines?: number;
  }

  export interface PressableProps {
    onPress?: () => void;
    disabled?: boolean;
    style?: unknown | ((state: { hovered?: boolean; pressed?: boolean }) => unknown);
    children?: React.ReactNode;
    accessibilityRole?: string;
    accessibilityLabel?: string;
  }

  export interface TextInputProps {
    value?: string;
    onChangeText?: (text: string) => void;
    placeholder?: string;
    placeholderTextColor?: string;
    keyboardType?: string;
    autoCapitalize?: string;
    multiline?: boolean;
    numberOfLines?: number;
    style?: unknown;
  }

  export const View: React.FC<ViewProps>;
  export const Text: React.FC<TextProps>;
  export const Pressable: React.FC<PressableProps>;
  export const TextInput: React.FC<TextInputProps>;

  export const StyleSheet: {
    create: <T extends Record<string, Record<string, unknown>>>(styles: T) => T;
  };

  export const Linking: {
    openURL: (url: string) => Promise<void>;
  };

  export function useWindowDimensions(): {
    width: number;
    height: number;
    scale: number;
    fontScale: number;
  };
}
