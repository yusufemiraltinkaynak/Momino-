import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

/** Kadın simgesi varyantları – fallback olarak renk/ikon. */
export const AVATAR_VARIANTS = {
  esmer: { bg: '#8B6914', icon: 'person' },
  sarisin: { bg: '#D4A017', icon: 'person' },
  kivircik: { bg: '#A67C52', icon: 'person' },
  siyah: { bg: '#1a1a1a', icon: 'person' },
  kumral: { bg: '#6B4423', icon: 'person' },
  koyu: { bg: '#2C1810', icon: 'person' },
  acik: { bg: '#C4956A', icon: 'person' },
  gri: { bg: '#5C5C5C', icon: 'person' },
  pembe: { bg: '#B87D7D', icon: 'person' },
};

const DEFAULT_VARIANT = 'esmer';

export default function AvatarIcon({ variant = DEFAULT_VARIANT, image, size = 48, style, borderColor }) {
  const { bg } = AVATAR_VARIANTS[variant] || AVATAR_VARIANTS[DEFAULT_VARIANT];
  const iconSize = Math.round(size * 0.55);

  return (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderWidth: borderColor ? 2 : 0,
          borderColor: borderColor || 'transparent',
          overflow: 'hidden',
        },
        style,
      ]}
    >
      {image ? (
        <Image source={image} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      ) : (
        <MaterialIcons name="person" size={iconSize} color="#fff" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
