<template>
  <div class="calculator">
    <h2 class="tool-heading">科学计算器</h2>
    
    <div class="calculator-display">
      <div class="display-history">{{ history }}</div>
      <div class="display-current">{{ display }}</div>
    </div>

    <div class="calculator-buttons">
      <button class="btn-calc btn-function" @click="clear">C</button>
      <button class="btn-calc btn-function" @click="deleteLast">⌫</button>
      <button class="btn-calc btn-function" @click="appendOperator('%')">%</button>
      <button class="btn-calc btn-operator" @click="appendOperator('/')">÷</button>

      <button class="btn-calc" @click="appendNumber('7')">7</button>
      <button class="btn-calc" @click="appendNumber('8')">8</button>
      <button class="btn-calc" @click="appendNumber('9')">9</button>
      <button class="btn-calc btn-operator" @click="appendOperator('*')">×</button>

      <button class="btn-calc" @click="appendNumber('4')">4</button>
      <button class="btn-calc" @click="appendNumber('5')">5</button>
      <button class="btn-calc" @click="appendNumber('6')">6</button>
      <button class="btn-calc btn-operator" @click="appendOperator('-')">−</button>

      <button class="btn-calc" @click="appendNumber('1')">1</button>
      <button class="btn-calc" @click="appendNumber('2')">2</button>
      <button class="btn-calc" @click="appendNumber('3')">3</button>
      <button class="btn-calc btn-operator" @click="appendOperator('+')">+</button>

      <button class="btn-calc btn-zero" @click="appendNumber('0')">0</button>
      <button class="btn-calc" @click="appendNumber('.')">.</button>
      <button class="btn-calc btn-equals" @click="calculate">=</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const display = ref('0')
const history = ref('')
const currentOperation = ref('')
const previousValue = ref('')
const shouldResetDisplay = ref(false)

const appendNumber = (num: string) => {
  if (shouldResetDisplay.value) {
    display.value = num
    shouldResetDisplay.value = false
  } else {
    display.value = display.value === '0' ? num : display.value + num
  }
}

const appendOperator = (operator: string) => {
  if (currentOperation.value && !shouldResetDisplay.value) {
    calculate()
  }
  previousValue.value = display.value
  currentOperation.value = operator
  history.value = `${display.value} ${operator}`
  shouldResetDisplay.value = true
}

const calculate = () => {
  if (!currentOperation.value || !previousValue.value) return

  const prev = parseFloat(previousValue.value)
  const current = parseFloat(display.value)
  let result = 0

  switch (currentOperation.value) {
    case '+':
      result = prev + current
      break
    case '-':
      result = prev - current
      break
    case '*':
      result = prev * current
      break
    case '/':
      result = prev / current
      break
    case '%':
      result = prev % current
      break
  }

  display.value = result.toString()
  history.value = `${previousValue.value} ${currentOperation.value} ${current} =`
  currentOperation.value = ''
  previousValue.value = ''
  shouldResetDisplay.value = true
}

const clear = () => {
  display.value = '0'
  history.value = ''
  currentOperation.value = ''
  previousValue.value = ''
  shouldResetDisplay.value = false
}

const deleteLast = () => {
  if (display.value.length > 1) {
    display.value = display.value.slice(0, -1)
  } else {
    display.value = '0'
  }
}
</script>

<style scoped>
.calculator {
  max-width: 400px;
  margin: 0 auto;
}

.tool-heading {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.calculator-display {
  background: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
  text-align: right;
}

.display-history {
  font-size: 0.875rem;
  color: var(--text-tertiary);
  min-height: 1.5rem;
  margin-bottom: var(--spacing-sm);
}

.display-current {
  font-size: 2.5rem;
  font-weight: 600;
  font-family: var(--font-mono);
  color: var(--text-primary);
  word-break: break-all;
}

.calculator-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-sm);
}

.btn-calc {
  padding: var(--spacing-lg);
  font-size: 1.25rem;
  font-weight: 500;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-base);
}

.btn-calc:hover {
  background: var(--bg-elevated);
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.btn-calc:active {
  transform: translateY(0);
}

.btn-function {
  background: var(--bg-elevated);
  color: var(--color-warning);
}

.btn-operator {
  background: var(--color-primary);
  color: white;
}

.btn-operator:hover {
  background: var(--color-primary-light);
}

.btn-equals {
  background: var(--color-success);
  color: white;
}

.btn-equals:hover {
  background: hsl(142, 71%, 55%);
}

.btn-zero {
  grid-column: span 2;
}
</style>
