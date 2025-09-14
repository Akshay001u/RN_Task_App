import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StatusBar, StyleSheet, Image } from 'react-native';
import { useSelector } from 'react-redux';
import StoreData from '../store/StoreData';
import { resetCartData, storeCartData } from '../store/ReduxStates';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CartScreen = () => {
  const reduxData = useSelector(State => State.ReduxState);
  const [cartList, setCartList] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    setCartList(StoreData.getState().ReduxState.cartData ?? []);
  }, [reduxData]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        style={styles.productImage}
        source={{
          uri: item.image_url
        }}
      />
      <View style={styles.details}>
        <Text numberOfLines={1} style={styles.title}>{item.name}</Text>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.price}>₹ {item.price}</Text>
        <Text numberOfLines={2} style={styles.description}>{item.description}</Text>
        <TouchableOpacity
          onPress={() => StoreData.dispatch(storeCartData(item))}
          style={styles.removeBtn}
        >
          <Text style={styles.removeBtnText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/icons/arrow.png')}
            style={styles.headerBtnImage}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart ({cartList?.length ?? 0})</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={cartList}
        keyExtractor={(i, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15, paddingBottom: 120 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Image
              source={require('../assets/icons/cart.png')}
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyText}>Your cart is empty</Text>
          </View>
        }
      />

      {cartList.length > 0 && (
        <TouchableOpacity
          onPress={() => StoreData.dispatch(resetCartData())}
          style={styles.clearCartBtn}
        >
          <Text style={styles.clearCartText}>🗑 Clear Cart</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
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
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  productImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  rating: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    color: '#10b981',
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 4,
  },
  removeBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#fee2e2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  removeBtnText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  clearCartBtn: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  clearCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyIcon: {
    width: 70,
    height: 70,
    tintColor: '#9ca3af',
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 18,
    color: '#6b7280',
    fontWeight: '500',
  },
});
