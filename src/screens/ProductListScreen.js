import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, StatusBar, Platform, Image } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import StoreData from '../store/StoreData';
import { storeCartData } from '../store/ReduxStates';
import { SafeAreaView } from 'react-native-safe-area-context';
import productsData from '../assets/products.json';
import SecureToken from '../components/SecureToken'
import { useSelector } from 'react-redux';

const PAGE_SIZE = 10;
const ITEM_HEIGHT = Platform.OS == 'android' ? 180 : 160;

const ProductListScreen = () => {
  const [page, setPage] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const reduxData = useSelector(State => State.ReduxState);

  useEffect(() => { loadMore(); }, []);



  const loadMore = useCallback(() => {
    if (loading) return;
    if (page * PAGE_SIZE >= productsData.length) return;
    setLoading(true);
    const start = page * PAGE_SIZE;
    const next = productsData.slice(start, start + PAGE_SIZE);
    setTimeout(() => {
      setData(prev => [...prev, ...next]);
      setPage(p => p + 1);
      setLoading(false);
    }, 200);
  }, [loading, page]);

  useEffect(() => {
    const cartIds = new Set(reduxData.cartData?.map(c => c.id) || []);
    const updatedList = productsData.map(product => ({
      ...product,
      isCart: cartIds.has(product.id) ? 1 : 0
    }));

    const paginated = updatedList.slice(0, page * PAGE_SIZE);
    setData(paginated);
  }, [reduxData, page]);

  const onCartPress = () => navigation.navigate('CartScreen');

  const onProfilePress = () => navigation.navigate('UserListScreen');

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        style={styles.image}
        source={{
          uri: item.image_url
        }}
        onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
      />

      <View style={styles.details}>
        <Text numberOfLines={1} style={styles.title}>{item.name}</Text>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.price}>₹ {item.price}</Text>
        <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>

        <TouchableOpacity
          onPress={() => StoreData.dispatch(storeCartData(item))}
          style={[styles.addBtn, { backgroundColor: item.isCart == 1 ? '#88b3e3ff' : '#4a90e2' }]}
          disabled={item.isCart == 1 ? true : false}
        >
          <Text style={styles.addBtnText}>{item.isCart == 1 ? "Added" : "+ Add to Cart"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={Platform.OS === 'android'} />
      <SecureToken />
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={onProfilePress}>
          <Image
            source={require('../assets/icons/account.png')}
            style={styles.profileHeaderBtnImage}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Products</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={onCartPress}>
          <Image
            source={require('../assets/icons/cart.png')}
            style={styles.cartHeaderBtnImage}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(i, index) => index.toString()}
        initialNumToRender={PAGE_SIZE}
        windowSize={11}
        maxToRenderPerBatch={PAGE_SIZE}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        getItemLayout={(d, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
        ListFooterComponent={loading ? <ActivityIndicator style={{ marginVertical: 20 }} size="large" color="#4a90e2" /> : null}
        removeClippedSubviews
        contentContainerStyle={{ padding: 15, paddingBottom: 100 }}
      />
    </SafeAreaView>
  )
}

export default ProductListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
    elevation: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333'
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center'
  },
  profileHeaderBtnImage: {
    width: 35,
    height: 35
  },
  cartHeaderBtnImage: {
    width: 28,
    height: 28
  },
  card: {
    height: ITEM_HEIGHT,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#eee'
  },
  details: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between'
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222'
  },
  rating: {
    fontSize: 14,
    color: '#888',
    marginTop: 2
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4a90e2',
    marginVertical: 4
  },
  desc: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8
  },
  addBtn: {
    backgroundColor: '#4a90e2',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  },
});
