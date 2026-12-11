import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable, Keyboard } from 'react-native';

export default function App() {
  // ===== ตัวแปร state =====
  const [score, setScore] = useState('');
  const [grade, setGrade] = useState('');
  const [gradeDesc, setGradeDesc] = useState(''); // เพิ่มสำหรับภารกิจท้าทายข้อ 1
  const [message, setMessage] = useState('');

  // ===== ฟังก์ชันคำนวณเกรด =====
  function calculateGrade() {
    const s = Number(score);

    // ตรวจข้อมูลก่อนคำนวณ
    if (score.trim() === '' || isNaN(s) || s < 0 || s > 100) {
      setGrade('');
      setGradeDesc('');
      setMessage('กรุณากรอกคะแนน 0 – 100');
      Keyboard.dismiss();
      return;
    }

    let g = '';
    let desc = '';

    if (s >= 80) {
      g = '4';
      desc = 'ดีเยี่ยม';
    } else if (s >= 75) {
      g = '3.5';
      desc = 'ดีมาก';
    } else if (s >= 70) {
      g = '3';
      desc = 'ดี';
    } else if (s >= 65) {
      g = '2.5';
      desc = 'ค่อนข้างดี';
    } else if (s >= 60) {
      g = '2';
      desc = 'ปานกลาง';
    } else if (s >= 55) {
      g = '1.5';
      desc = 'อ่อน';
    } else if (s >= 50) {
      g = '1';
      desc = 'อ่อนมาก';
    } else {
      g = '0';
      desc = 'ต่ำกว่าเกณฑ์';
    }

    setGrade(g);
    setGradeDesc(desc);
    setMessage(s >= 50 ? 'ผ่าน ยินดีด้วย!' : 'ไม่ผ่าน สู้ใหม่นะ');
    Keyboard.dismiss();
  }

  // ===== ฟังก์ชันล้างข้อมูล =====
  function clearAll() {
    setScore('');
    setGrade('');
    setGradeDesc('');
    setMessage('');
  }

  return (
    // ภารกิจท้าทายข้อ 3: เปลี่ยนพื้นหลังเป็นสีเขียวอ่อน (#DCFCE7) เมื่อได้เกรด 4
    <View style={[styles.container, grade === '4' && styles.bgGradeFour]}>
      <Text style={styles.title}>คำนวณเกรด</Text>

      <Text style={styles.label}>คะแนนรวม (0 – 100)</Text>
      <TextInput
        style={styles.input}
        value={score}
        onChangeText={setScore}
        keyboardType="numeric"
        placeholder="เช่น 78"
        maxLength={5}
      />

      <Pressable style={styles.btn} onPress={calculateGrade}>
        <Text style={styles.btnText}>คำนวณ</Text>
      </Pressable>

      {grade !== '' && (
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>ระดับผลการเรียน</Text>
          <Text style={[styles.grade, grade === '0' ? styles.fail : styles.pass]}>
            {grade}
          </Text>
          {/* ภารกิจท้าทายข้อ 1: แสดงคำอธิบายใต้เกรด */}
          <Text style={[styles.gradeDesc, grade === '0' ? styles.fail : styles.pass]}>
            ({gradeDesc})
          </Text>
        </View>
      )}

      <Text style={styles.message}>{message}</Text>

      <Pressable onPress={clearAll}>
        <Text style={styles.clear}>ล้างข้อมูล</Text>
      </Pressable>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  bgGradeFour: {
    backgroundColor: '#DCFCE7',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: '#334155',
  },
  input: {
    width: '80%',
    borderWidth: 2,
    borderColor: '#93C5FD',
    borderRadius: 12,
    padding: 12,
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: '#FFFFFF',
  },
  btn: {
    width: '80%',
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  resultBox: {
    marginTop: 12,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 16,
    color: '#334155',
  },
  grade: {
    fontSize: 80,
    fontWeight: 'bold',
  },
  gradeDesc: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: -6,
  },
  message: {
    fontSize: 18,
    color: '#0F172A',
  },
  pass: {
    color: '#16A34A',
  },
  fail: {
    color: '#DC2626',
  },
  clear: {
    marginTop: 8,
    fontSize: 16,
    color: '#64748B',
    textDecorationLine: 'underline',
  },
});