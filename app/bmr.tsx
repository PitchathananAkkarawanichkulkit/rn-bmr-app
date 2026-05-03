import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from "react-native";
import React from "react";
import { HeaderTitle } from "@react-navigation/elements";

export default function Bmr() {
  return (
    <ScrollView>
      <View style={styles.headerbmr}>
        // ส่วนหัวของแอปที่มีรูปภาพและข้อความ
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3063/3063827.png",
          }}
          style={styles.imglogo}
        />
        <Text style={styles.HeaderTitle}>BMR Calculator</Text>
        <Text style={styles.HeaderSubTitle}>
          อัตราการเผาผลาญพลังงานพื้นฐานที่ร่างกายต้องการ
        </Text>
      </View>
      // ส่วนของการเลือกเพศและกรอกข้อมูลน้ำหนักและส่วนสูง
      <View style={styles.genderBox}>
        <Text style={styles.genderTitle}>เพศ (Gender)</Text>
        <View style={styles.genderSelect}>
          <TouchableOpacity style={styles.btngender}>
            <Image
              source={require("@/assets/images/male.png")}
              style={styles.genderIcon}
            />
            <Text>ชาย</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btngender}>
            <Image
              source={require("@/assets/images/female.png")}
              style={styles.genderIcon}
            />
            <Text>หญิง</Text>
          </TouchableOpacity>
        </View>
      </View>
      // ส่วนของการกรอกข้อมูลน้ำหนักและส่วนสูง
      <View style={styles.whBox}>
        <View style={styles.whTitle}>
          <Text style={styles.txtwh}>น้ำหนัก (kg)</Text>
          <Text style={styles.txtwh}>ส่วนสูง (cm)</Text>
        </View>
        // ช่องกรอกข้อมูลน้ำหนักและส่วนสูง
        <View style={styles.whInput}>
          <TextInput
            style={styles.tinputwh}
            keyboardType="numeric"
            placeholder="เช่น 50 - 70"
          />
          <TextInput
            style={styles.tinputwh}
            keyboardType="numeric"
            placeholder="เช่น 150 - 180"
          />
        </View>
      </View>
      // ส่วนของการกรอกข้อมูลอายุ
      <View style={styles.ageBox}>
        <Text style={styles.ageTitle}>อายุ (Age)</Text>
        <TextInput
          style={styles.tinputage}
          keyboardType="numeric"
          placeholder="เช่น 20 - 50"
        />
      </View>
      // ปุ่มสำหรับคำนวณ BMR
      <TouchableOpacity style={styles.btnBmr}>
        <Text>คำนวณ BMR</Text>
      </TouchableOpacity>
      // ส่วนแสดงผลลัพธ์ BMR
      <View style={styles.resultBox}>
        <Text style={styles.resulTitle1}>ผลลัพธ์ BMR</Text>
        <Text style={styles.resulTitle2}>0</Text>
        <Text style={styles.resulTitle3}>แคลอรี่</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  resulTitle1: {
    fontFamily: "kanit-700bold",
    marginBottom: 5,
  },
  resulTitle2: {
    fontFamily: "kanit-700bold",
    fontSize: 40,
    marginBottom: 5,
    color: "#d752af",
  },
  resulTitle3: {
    fontFamily: "kanit-400regular",
    fontSize: 18,
    color: "#888",
    marginBottom: 5,
  },

  resultBox: {
    marginVertical: 15,
    marginHorizontal: 25,
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  btnBmr: {
    height: 50,
    backgroundColor: "#d752af",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 25,
    marginHorizontal: 25,
    paddingVertical: 10,
  },
  tinputage: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: "#fff",
    marginTop: 5,
  },
  ageTitle: {
    fontFamily: "kanit-700bold",
  },

  ageBox: {
    marginVertical: 5,
    marginHorizontal: 25,
  },
  tinputwh: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: "#fff",
  },
  txtwh: {
    width: "48%",
    fontFamily: "kanit-700bold",
  },
  whTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },

  whInput: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  whBox: {
    marginVertical: 5,
    marginHorizontal: 25,
  },

  btngender: {
    width: "48%",
    height: 75,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f3efef",
  },

  headerbmr: {
    height: 200,
  },

  imglogo: {
    width: "100%",
    height: "100%",
  },

  HeaderTitle: {
    position: "absolute",
    bottom: 40,
    left: 20,
    fontSize: 28,
    fontWeight: "bold",
    color: "#0c0c0c",
  },

  HeaderSubTitle: {
    position: "absolute",
    bottom: 20,
    left: 20,
    color: "#000000",
  },

  genderBox: {
    marginVertical: 20,
    marginHorizontal: 25,
  },
  genderTitle: {
    fontFamily: "kanit-700bold",
    marginBottom: 10,
  },

  genderSelect: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  genderIcon: {
    width: 30,
    height: 30,
  },
});
