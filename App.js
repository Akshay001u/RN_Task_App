import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux'
import StoreData from './src/store/StoreData';
import ProductListScreen from './src/screens/ProductListScreen'
import CartScreen from './src/screens/CartScreen'
import UserListScreen from './src/screens/UserListScreen'
import UserDetailsScreen from './src/screens/UserDetailsScreen'

const Stack = createNativeStackNavigator();
const persistor = persistStore(StoreData)

const linking = {
  prefixes: ['myapp://'],
  config: { screens: { UserDetailsScreen: 'user/:id' } }
};

const App = () => {
  return (
    <Provider store={StoreData}>
      <PersistGate persistor={persistor}>
        <NavigationContainer linking={linking}>
          <Stack.Navigator initialRouteName="ProductListScreen" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="ProductListScreen" component={ProductListScreen} />
            <Stack.Screen name="CartScreen" component={CartScreen} />
            <Stack.Screen name="UserListScreen" component={UserListScreen} />
            <Stack.Screen name="UserDetailsScreen" component={UserDetailsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}

export default App