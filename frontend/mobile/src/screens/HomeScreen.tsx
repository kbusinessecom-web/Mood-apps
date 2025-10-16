/** Home Screen - Mobile */
import { View, Text, Button, StyleSheet } from 'react-native'

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nutrition & Humeur</Text>
      <Text style={styles.subtitle}>Votre bien-être mental par la nutrition</Text>
      <Button title="Se connecter" onPress={() => navigation.navigate('Login')} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 30, textAlign: 'center' },
})
