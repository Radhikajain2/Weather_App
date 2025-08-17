/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */
import React, { useEffect, useState, useContext } from 'react';
import { View, ImageBackground, Text, Switch } from 'react-native';

import { ScaledSheet } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/Ionicons';

import { deviceHeight, deviceWidth } from '../Dimensions';

import { API_KEY } from '../../Constant';
import { ThemeContext } from '../../ThemeContext';

export default function Details(props) {
  const [data, setData] = useState();
  const { name } = props.route.params;
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);

  const styles = getStyles(theme);
  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API_KEY}`,
    )
      .then(res => res.json())
      .then(res => setData(res))
      .catch(err => console.log(err));
  }, []);

  const Data = ({ title, value }) => (
    <View style={styles.WindContainer}>
      <Text style={[styles.windText, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.wind, { color: theme.text }]}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.styleImage}>
      <ImageBackground
        source={require('../../image/image.jpg')}
        style={styles.styleBackground}
        imageStyle={[styles.image, { backgroundColor: theme.background }]}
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
        {data ? (
          <View style={styles.dataContainer}>
            <View>
              <Text style={[styles.nameText, { color: theme.text }]}>
                {name}
              </Text>
              <Text style={[styles.data, { color: theme.text }]}>
                {data.weather[0].main}
              </Text>
            </View>
            <Text style={[styles.temp, { color: theme.text }]}>
              {(data.main.temp - 273).toFixed(2)}&deg;C
            </Text>
            <View>
              <Text style={[styles.weatherStyle, { color: theme.text }]}>
                Weather Details
              </Text>
              <View style={styles.windStyle}>
                <Data value={data.wind.speed} title="Wind" />
                <Data value={data.main.pressure} title="Pressure" />
                <Data value={`${data.main.humidity}%`} title="Humidity" />
                <Data value={data.visibility} title="Visibility" />
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const getStyles = theme =>
  ScaledSheet.create({
    image: { opacity: 0.6 },
    container: {
      position: 'absolute',
      paddingVertical: '10@ms',
      paddingHorizontal: '10@ms',
      width: deviceWidth,
      height: deviceHeight,
    },
    styleImage: {
      flex: 1,
      backgroundColor: theme.background,
    },
    styleBackground: {
      height: deviceHeight,
      width: deviceWidth,
      position: 'absolute',
    },
    darkLight: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginLeft: 10,
    },
    iconStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: deviceWidth - 15,
    },
    nameText: {
      fontSize: '40@ms',
      marginTop: '15@ms',
      marginBottom: '5@ms',
    },
    dataContainer: {
      flexDirection: 'column',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      height: deviceHeight - 100,
    },
    data: {
      fontSize: '22@ms',
      textAlign: 'center',
      marginTop: '7@ms',
    },
    temp: {
      fontSize: '50@ms',
      marginVertical: '15@ms',
    },
    weatherStyle: {
      fontSize: '22@ms',
      marginBottom: '16@ms',
      marginTop: '5@ms',
    },
    windStyle: {
      width: deviceWidth - 60,
    },
    WindContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '5@ms',
    },
    windText: {
      fontSize: '22@ms',
    },
    wind: {
      fontSize: '22@ms',
    },
  });
