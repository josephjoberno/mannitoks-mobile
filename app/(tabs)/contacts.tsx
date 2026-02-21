import ContactCard from '@/components/ContactCard';
import ContactFavouriteCard from '@/components/ContactFavouriteCard';
import { COLORS, SIZES, icons, images } from '@/constants';
import { allContacts, allFavouriteContacts } from '@/data';
import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, ImageSourcePropType, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabBar, TabView } from 'react-native-tab-view';

interface Contact {
  id: string;
  name: string;
  email: string;
  image: string;
}

interface ContactListProps {
  contacts: Contact[];
}

interface TabRoute {
  key: string;
  title: string;
}

interface RenderLabelProps {
  route: TabRoute;
  focused: boolean;
}

const AllContact: React.FC<ContactListProps> = ({ contacts }) => {
  const navigation = useNavigation<NavigationProp<any>>();

  return (
    <View>
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        style={{ marginVertical: 12 }}
        renderItem={({ item }) => (
          <ContactCard
            name={item.name}
            email={item.email}
            image={item.image}
            onPress={() => { navigation.navigate("contactdetails") }}
          />
        )}
      />
    </View>
  );
};

const FavouriteContact: React.FC<ContactListProps> = ({ contacts }) => {
  const navigation = useNavigation<NavigationProp<any>>();

  return (
    <View>
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        style={{ marginVertical: 12 }}
        renderItem={({ item }) => (
          <ContactFavouriteCard
            name={item.name}
            email={item.email}
            image={item.image}
            onPress={() => { navigation.navigate("contactdetails") }}
          />
        )}
      />
    </View>
  );
};

const ContactsScreen: React.FC = () => {
   const navigation = useNavigation<NavigationProp<any>>();
  const layout = useWindowDimensions();
  const { colors, dark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'first', title: 'All Contact' },
    { key: 'second', title: 'Favourite' },
  ]);

  const [filteredAllContacts, setFilteredAllContacts] = useState<Contact[]>(allContacts);
  const [filteredFavouriteContacts, setFilteredFavouriteContacts] = useState<Contact[]>(allFavouriteContacts);

  useEffect(() => {
    const filteredAll = allContacts.filter(contact =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredAllContacts(filteredAll);

    const filteredFavourites = allFavouriteContacts.filter(contact =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredFavouriteContacts(filteredFavourites);
  }, [searchQuery]);

  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={{
        backgroundColor: COLORS.primary,
      }}
      style={{
        backgroundColor: colors.background,
      }}
      activeColor={COLORS.primary}
      inactiveColor={dark ? COLORS.white : COLORS.greyscale900}
      renderLabel={({ route, focused }: RenderLabelProps) => (
        <Text style={[{
          color: focused ? COLORS.primary : 'gray',
          fontSize: 16,
          fontFamily: "bold"
        }]}>
          {route.title}
        </Text>
      )}
    />
  )

  const renderScene = ({ route }: { route: { key: string } }) => {
    switch (route.key) {
      case 'first':
        return <AllContact contacts={filteredAllContacts} />;
      case 'second':
        return <FavouriteContact contacts={filteredFavouriteContacts} />;
      default:
        return null;
    }
  };

   const renderHeader = () => {
    return (
      <View style={[styles.headerContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
        <TouchableWithoutFeedback>
          <Image source={images.logo2} resizeMode='contain' style={[styles.logoIcon, { 
            tintColor: dark ? COLORS.white : COLORS.green2
          }]} />
        </TouchableWithoutFeedback>
        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Contacts</Text>
        <TouchableOpacity>
          <Image source={icons.moreVertical} resizeMode='contain' style={[styles.moreIcon, { tintColor: dark ? COLORS.white : COLORS.greyscale900 }]} />
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {renderHeader()}
        <View style={[styles.searchBarContainer, { backgroundColor: dark ? COLORS.dark2 : COLORS.secondaryWhite }]}>
          <TouchableOpacity>
            <Image
              source={icons.search2 as ImageSourcePropType}
              resizeMode='contain'
              style={styles.searchIcon}
            />
          </TouchableOpacity>
          <TextInput
            placeholder='Search name, username, or email...'
            placeholderTextColor={COLORS.gray}
            style={[styles.searchInput, { color: dark ? COLORS.white : COLORS.greyscale900 }]}
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: layout.width }}
            renderTabBar={renderTabBar}
          />
        </View>
      </View>
      <TouchableOpacity style={styles.plusBtn} onPress={()=>navigation.navigate("addnewcontact")}>
         <Image source={icons.addition} resizeMode='contain' style={styles.plusIcon} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: COLORS.white
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16
  },
  searchBarContainer: {
    width: SIZES.width - 32,
    backgroundColor: COLORS.secondaryWhite,
    padding: 16,
    borderRadius: 12,
    height: 52,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 22
  },
  searchIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.gray
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "regular",
    marginHorizontal: 8
  },
  filterIcon: {
    width: 24,
    height: 24,
    tintColor: COLORS.primary
  },
  plusIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.greyscale900
  },
  plusBtn: {
    height: 60,
    width: 60,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 108,
    right: 16,
    borderRadius: 999
  },
  headerContainer: {
    width: SIZES.width - 32,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: COLORS.white,
    paddingTop: 12,
    paddingBottom: 12
  },
  logoIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.green2
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "bold",
    color: COLORS.greyscale900
  },
  moreIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.greyscale900
  },
})

export default ContactsScreen