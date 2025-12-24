import {useColorScheme} from 'react-native';
import {useMemo} from 'react';
import {Theme} from '../types';
import {getTheme} from '../themes';

export const useTheme = (): Theme => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return useMemo(() => getTheme(isDark), [isDark]);
};

