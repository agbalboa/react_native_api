import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../api/axiosConfig';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Home() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/api/users');
        setUsers(response.data.users);
      } catch (err: any) {
        setError('Failed to load users. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#DC3545" />
          <Text style={styles.loadingText}>Loading users...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.userCard}>
              <Text style={styles.userName}>ID #{item.id}. {item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
            </View>
          )}
          ListHeaderComponent={
            <View>
              <Text style={styles.header}>Registered Users</Text>
              <Text style={styles.userCount}>{users.length} user{users.length !== 1 ? 's' : ''} registered</Text>
            </View>
          }
          ListEmptyComponent={<Text style={styles.emptyText}>No users found.</Text>}
        />
      )}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, marginTop: 50 },
  userCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  userName: { fontSize: 18, fontWeight: 'bold' },
  userEmail: { color: '#666', marginTop: 4 },
  userCount: { fontSize: 14, color: '#888', marginBottom: 12, marginTop: -10 },
  loadingText: { marginTop: 10, color: '#666', fontSize: 16 },
  errorText: { color: '#DC3545', fontSize: 16, textAlign: 'center' },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 20 },
  logoutButton: {
    backgroundColor: '#DC3545',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});