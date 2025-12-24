import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '../hooks';
import {useAppSelector} from '../hooks';

const ProfileScreen: React.FC = () => {
  const theme = useTheme();
  const {user} = useAppSelector(state => state.auth);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.content}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Profile
        </Text>
        {user ? (
          <View style={styles.userInfo}>
            <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
              Name:
            </Text>
            <Text style={[styles.value, {color: theme.colors.text}]}>
              {user.name}
            </Text>
            <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
              Email:
            </Text>
            <Text style={[styles.value, {color: theme.colors.text}]}>
              {user.email}
            </Text>
          </View>
        ) : (
          <Text style={[styles.message, {color: theme.colors.textSecondary}]}>
            Not logged in
          </Text>
        )}
      </View>
    </View>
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
  userInfo: {
    marginTop: 16,
  },
  label: {
    fontSize: 14,
    marginTop: 12,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
  message: {
    fontSize: 16,
    marginTop: 16,
  },
});

export default ProfileScreen;

