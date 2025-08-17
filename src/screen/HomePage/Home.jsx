/* eslint-disable react-native/no-inline-styles */
import React, { useState, useContext } from 'react';
import {
  ImageBackground,
  TouchableOpacity,
  Text,
  TextInput,
  FlatList,
  View,
  Switch,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';
import { moderateScale, ScaledSheet } from 'react-native-size-matters';

import Cards from '../OtherPaes/Cards';
import { deviceHeight, deviceWidth } from '../Dimensions';

import { ThemeContext } from '../../ThemeContext';

export default function Home(props) {
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);
  const [city, setCity] = useState('');

  const cities = [
    { name: 'New Delhi', image: require('../../image/image1.jpg') },
    { name: 'New York', image: require('../../image/image2.jpg') },
    { name: 'London', image: require('../../image/image3.jpg') },
    { name: 'San Francisco', image: require('../../image/image4.jpg') },
    { name: 'New Jersey', image: require('../../image/image5.jpg') },
  ];

  const styles = getStyles(theme);

  return (
    <View style={styles.styleImage}>
      <ImageBackground
        source={require('../../image/image.jpg')}
        style={styles.styleBackground}
        imageStyle={styles.backgroundImage}
      />
      <View style={styles.container}>
        <View style={styles.iconStyle}>
          <View style={styles.darkLight}>
            <Icon
              name={isDark ? 'moon' : 'sunny'}
              size={24}
              color={theme.icon}
            />
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              thumbColor={isDark ? '#fff' : '#232323'}
              trackColor={{ false: '#d2d2d2', true: '#444' }}
              style={{ marginHorizontal: 6 }}
            />
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.welcomText}>Weather App</Text>
          <Text style={styles.searchText}>Search the city by the name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              value={city}
              onChangeText={val => setCity(val)}
              placeholder="Search City"
              placeholderTextColor={theme.placeholder}
              style={styles.inputStyle}
              multiline={true}
            />
            <TouchableOpacity
              onPress={() =>
                props.navigation.navigate('Details', { name: city })
                
              }
            >
              <Icon name="search" color={theme.icon} size={20} />
            </TouchableOpacity>
          </View>
          <Text style={styles.locationStyle}>My Location</Text>
          <FlatList
            horizontal
            data={cities}
            renderItem={({ item }) => (
              <Cards
                name={item.name}
                image={item.image}
                navigation={props.navigation}
              />
            )}
            keyExtractor={item => item.name}
          />
        </View>
      </View>
    </View>
  );
}

const getStyles = theme =>
  ScaledSheet.create({
    image: { opacity: 0.6, backgroundColor: theme.background },
    styleImage: {
      flex: 1,
      backgroundColor: theme.background,
    },
    container: {
      position: 'absolute',
      paddingVertical: '10@ms',
      paddingHorizontal: '10@ms',
    },
    iconStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: deviceWidth - 15,
    },
    styleBackground: {
      height: deviceHeight,
      width: deviceWidth,
      position: 'absolute',
    },
    backgroundImage: {
      opacity: 0.6,
      backgroundColor: theme.background,
    },
    textContainer: {
      paddingHorizontal: '20@ms',
      marginTop: '80@ms',
    },
    darkLight: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginBottom: 0,
      marginLeft: 10,
    },
    welcomText: {
      fontSize: '33@ms',
      color: theme.text,
    },

    inputContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: moderateScale(50),
      borderWidth: 1,
      borderColor: theme.border,
      marginTop: '16@ms',
      paddingHorizontal: '10@ms',
      backgroundColor: theme.inputBackground,
    },

    searchText: {
      color: theme.text,
      fontSize: '20@ms',
      fontWeight: 'bold',
    },
    inputStyle: {
      flex: 1,
      paddingHorizontal: '10@ms',
      color: theme.text,
      fontSize: '16@ms',
      textAlignVertical: 'center',
    },

    locationStyle: {
      color: theme.text,
      fontSize: '20@ms',
      paddingHorizontal: '10@ms',
      marginTop: '190@ms',
      marginBottom: '15@ms',
    },
  });
