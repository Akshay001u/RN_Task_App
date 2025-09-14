import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar, Platform, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react'
import { useNavigation, useNavigationState, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';


const UserDetailsScreen = () => {
  const route = useRoute();
  const { id } = route.params;
  const navigation = useNavigation()
  const [user, setUser] = useState()
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    getUserData()
  })


  const getUserData = async () => {
    axios.get(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    ).then(async (response) => {
      setUser(response.data)
    })
      .catch((error) => {
        console.log('Fetch failed', error);
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const onBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: 'ProductListScreen' }],
      });
    }
  }

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size={'large'} color={'#3b82f6'} />
        <Text style={styles.loaderText}>Loading users...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar hidden={Platform.OS == 'android'} />
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={onBackPress}>
            <Image
              source={require('../assets/icons/arrow.png')}
              style={styles.headerBtnImage}
            />
          </TouchableOpacity>
          <Image
            source={require('../assets/icons/account.png')}
            style={styles.profileImage}
          />
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.username}>@{user?.username}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📧 Contact Info</Text>
          <Text style={styles.item}>Email: {user?.email}</Text>
          <Text style={styles.item}>Phone: {user?.phone}</Text>
          <Text style={styles.item}>Website: {user?.website}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🏠 Address</Text>
          <Text style={styles.item}>{user?.address.suite}, {user?.address.street}</Text>
          <Text style={styles.item}>{user?.address.city} - {user?.address.zipcode}</Text>
          <Text style={styles.item}>Lat: {user?.address.geo.lat}, Lng: {user?.address.geo.lng}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🏢 Company</Text>
          <Text style={styles.item}>Name: {user?.company.name}</Text>
          <Text style={styles.item}>Catchphrase: "{user?.company.catchPhrase}"</Text>
          <Text style={styles.item}>Business: {user?.company.bs}</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

export default UserDetailsScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9'
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    left: 10,
    top: 10
  },
  headerBtnImage: {
    width: 20,
    height: 20
  },
  profileImage: {
    width: 80,
    height: 80,
    marginTop: 40
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10
  },
  username: {
    fontSize: 16,
    color: '#666'
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#4a90e2'
  },
  item: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4
  },
  button: {
    margin: 20,
    padding: 15,
    backgroundColor: '#4a90e2',
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 10,
    fontSize: 16,
    color: '#4b5563',
  }
});