import { View, Text, StatusBar, StyleSheet, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import NetInfo from '@react-native-community/netinfo';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const UserListScreen = () => {
  const [userList, setUserList] = useState([])
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation()

  useEffect(() => {
    try {
      NetInfo.fetch().then(async (state) => {
        if (state.isConnected) {
          getUserData()
        } else {
          const cached = await AsyncStorage.getItem('users_cached');
          const parsed = JSON.parse(cached);
          setUserList(parsed || [])
           setLoading(false);
        }
      });
    } catch (error) {
      console.log('Fetch failed', error);
    }
  }, []);

  const getUserData = async () => {
    axios.get(
      'https://jsonplaceholder.typicode.com/users',
    ).then(async (response) => {
      setUserList(response.data)
      await AsyncStorage.setItem('users_cached', JSON.stringify(response.data));
    })
      .catch((error) => {
        console.log('Fetch failed', error);
      })
      .finally(() => {
         setLoading(false);
      })
  }

  const onPressUser = (item) => {
    navigation.navigate('UserDetailsScreen', { id: item.id })
  }

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size={'large'} color={'#3b82f6'} />
        <Text style={styles.loaderText}>Loading users...</Text>
      </View>
    )
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.userCard} onPress={() => onPressUser(item)}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarText}>
          {item.name.charAt(0)}
        </Text>
      </View>
      <View style={styles.userDetailView}>
        <Text style={styles.userTitle}>{item.name}</Text>
        <Text style={styles.userLocation}>
          {item.address.street}, {item.address.city}
        </Text>
      </View>
      <Image
        source={require('../assets/icons/arrow.png')}
        style={styles.arrowIcon}
      />
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      <View style={styles.headerView}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/icons/arrow.png')}
            style={styles.headerBtnImage}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Users</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <FlatList
        data={userList}
        keyExtractor={(i, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Image
              source={require('../assets/icons/account.png')}
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyListText}>No Users Found</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

export default UserListScreen

const styles = StyleSheet.create({
  headerView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBtnImage: {
    width: 22,
    height: 22,
    tintColor: '#374151',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3b82f6',
  },
  userDetailView: {
    flex: 1,
    marginLeft: 15,
  },
  userTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  userLocation: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  arrowIcon: {
    width: 18,
    height: 18,
    tintColor: '#9ca3af',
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
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 100,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    tintColor: '#9ca3af',
    marginBottom: 10,
  },
  emptyListText: {
    fontSize: 18,
    color: '#6b7280',
    fontWeight: '500',
  },
});
