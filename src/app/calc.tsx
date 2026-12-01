
import { useState, useEffect } from 'react'
import { StyleSheet, Text, View, TextInput } from 'react-native'

export default function calc() {
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [total, setTotal] = useState<number | null>(null)
  const [vat, setVat] = useState<number | null>(null)
  const [error, setError] = useState('')

  
  const calculateTotal = (price: number, quantity: number) => {
    return price * quantity
  }

  
  useEffect(() => {
    if (price.trim() === '' || quantity.trim() === '') {
      setError('กรุณาปฏิบัติตามราคาและจำนวน')
      setTotal(null)
      setVat(null)
      return
    }

    const p = Number(price)
    const q = Number(quantity)

    if (!Number.isFinite(p) || !Number.isFinite(q) || p < 0 || q <= 0) {
      setError('กรุณาปฏิบัติตามราคาและจำนวน')
      setTotal(null)
      setVat(null)
      return
    }

    const result = calculateTotal(p, q)
    const vatResult = result * 0.07

    setTotal(result)
    setVat(vatResult)
    setError('')
  }, [price, quantity])

  return (
    <View style={styles.container}>

      <Text style={styles.label}>ราคาสินค้า</Text>
      <TextInput
        style={styles.input}
        placeholder="กรอกราคาสินค้า"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={styles.label}>จำนวนสินค้า</Text>
      <TextInput
        style={styles.input}
        placeholder="กรอกจำนวนสินค้า"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      {total !== null && vat !== null && (
        <View style={styles.result}>
          <Text style={styles.resultText}>
            ราคารวม: {total.toFixed(2)} บาท
          </Text>

          <Text style={styles.resultText}>
            VAT 7%: {vat.toFixed(2)} บาท
          </Text>

          <Text style={styles.finalTotal}>
            รวมสุทธิ: {(total + vat).toFixed(2)} บาท
          </Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2563eb',
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 18,
    marginBottom: 20,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 15,
  },
  result: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginTop: 25,
  },
  resultText: {
    fontSize: 18,
    marginBottom: 12,
  },
  finalTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#16a34a',
    marginTop: 8,
  },
})
