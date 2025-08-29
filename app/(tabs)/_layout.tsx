import { Tabs } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const TabIcon = ({
  source,
  label,
  focused,
}: {
  source: any;
  label: string;
  focused: boolean;
}) => {
  return (
    <View
      style={[
        styles.iconContainer,
        {
          backgroundColor: focused ? "#e0f7fa" : "transparent",
          borderRadius: 10,
          padding: 3,
        },
      ]}
    >
      <Image
        source={source}
        style={[
          styles.icon,
          { tintColor: focused ? "#53B175" : "#8e8e93" }, // active blue, inactive gray
        ]}
      />
      <Text
        style={[
          styles.label,
          {
            color: focused ? "#53B175" : "#8e8e93",
            fontWeight: focused ? "700" : "400",
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 90, // make enough space for icon + text
          paddingBottom: 10,
          paddingTop: 15,
          backgroundColor: "#fff", // clean background
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={require("../../assets/images/Shop.png")}
              label="Shop"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={require("../../assets/images/explore.png")}
              label="Explore"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={require("../../assets/images/cart.png")}
              label="Cart"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={require("../../assets/images/fav.png")}
              label="Favorites"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={require("../../assets/images/profile.png")}
              label="Profile"
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    width: 60,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    gap: 2, // small space between icon and text
  },
  icon: {
    width: 20, // slightly smaller so it fits
    height: 20,
    resizeMode: "contain",
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
  },
});

export default TabLayout;
