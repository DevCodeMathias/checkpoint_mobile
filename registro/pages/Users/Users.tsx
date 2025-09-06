import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';

interface User {
  id: any;
  name: string;
  email: string;
  photo: string;
}

type RootStackParamList = {
  Users: undefined;
  Registro: undefined;
};

type UsersScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Users'>;

type Props = {
  navigation: UsersScreenNavigationProp;
};

const Users = ({ navigation }: Props) => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      const storedUsers = await AsyncStorage.getItem('users');
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        setUsers([]);
      }
    };

    loadUsers();

    const unsubscribe = navigation.addListener('focus', loadUsers);

    return unsubscribe;
  }, [navigation]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: '#ed145b',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
        fontSize: 22,
      },
      headerTitle: 'Lista de Usuarios',
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('Registro')}
          style={{ marginRight: 15 }}
          activeOpacity={0.7}
        >
          <Text style={{ color: '#fff', fontSize: 30, fontWeight: 'bold' }}>+</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.userContainer}>
      <Image source={{ uri: item.photo }} style={styles.avatar} />
      <View style={styles.userInfo}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
    </View>
  );
  

  return (
    <View style={{ flex: 1 }}>
      {users.length > 0 ? (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee' }} />}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={{ fontSize: 16, color: '#888' }}>Nenhum usuário cadastrado.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "white",
    padding:16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc' 
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27, 
    backgroundColor: '#ccc',
  },
  userInfo: {
    marginLeft: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  email: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Users;
