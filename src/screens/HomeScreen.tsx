import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useTheme} from '../hooks';
import {Button} from '../components/common';

const HomeScreen: React.FC = () => {
  const theme = useTheme();

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.content}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Welcome to {require('../../app.json').name}
        </Text>
        <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
          Bủh bủh dark dark lmao
        </Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Features Included:
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ React Navigation
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ Redux Toolkit with Persist
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ API Service Layer
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ Authentication Service
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ Theme System
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ Common Components
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ Error Handling
          </Text>
          <Text style={[styles.feature, {color: theme.colors.textSecondary}]}>
            ✓ TypeScript Support
          </Text>
        </View>

        <Button
          title="Get Started"
          onPress={() => console.log('Get Started pressed')}
          style={styles.button}
        />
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  feature: {
    fontSize: 16,
    marginBottom: 8,
  },
  button: {
    marginTop: 16,
  },
});

export default HomeScreen;