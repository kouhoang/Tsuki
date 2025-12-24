import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useTheme} from '../hooks';
import {useAppDispatch, useAppSelector} from '../hooks';
import {logoutAsync} from '../store/slices/authSlice';
import {Button} from '../components/common';

const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const {isAuthenticated} = useAppSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(logoutAsync());
  };

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.content}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Settings
        </Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            App Information
          </Text>
          <Text style={[styles.info, {color: theme.colors.textSecondary}]}>
            Version: {require('../../app.json').version || '0.0.1'}
          </Text>
          <Text style={[styles.info, {color: theme.colors.textSecondary}]}>
            Status: {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
          </Text>
        </View>

        {isAuthenticated && (
          <View style={styles.section}>
            <Button
              title="Logout"
              onPress={handleLogout}
              variant="outline"
              style={styles.button}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
  },
  button: {
    marginTop: 8,
  },
});

export default SettingsScreen;

