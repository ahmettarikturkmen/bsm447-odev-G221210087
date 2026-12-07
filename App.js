import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { KayitProvider } from './context/KayitContext';
import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          title: 'Kişi Rehberi',
          tabBarLabel: 'Liste',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>👥</Text>,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>⭐</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// Stack: sekmeler altta, Detay bunların üstünde açılır
export default function App() {
  return (
    <KayitProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Sekmeler"
            component={Sekmeler}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="Detay" component={DetayEkrani} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </KayitProvider>
  );
}
