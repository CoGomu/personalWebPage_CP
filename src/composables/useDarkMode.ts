import { ref, onMounted } from 'vue'

export function useDarkMode() {
  const isDark = ref(false)

  const updateDarkClass = () => {
    if (typeof document !== 'undefined') {
      if (isDark.value) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }

  const toggleDarkMode = () => {
    isDark.value = !isDark.value
    updateDarkClass()
    localStorage.setItem('darkMode', String(isDark.value))
  }

  const setDark = (value: boolean) => {
    isDark.value = value
    updateDarkClass()
    localStorage.setItem('darkMode', String(isDark.value))
  }

  onMounted(() => {
    const savedMode = localStorage.getItem('darkMode')
    if (savedMode !== null) {
      isDark.value = savedMode === 'true'
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    updateDarkClass()
  })

  // Listen for storage events (cross-tab sync)
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === 'darkMode') {
        isDark.value = e.newValue === 'true'
        updateDarkClass()
      }
    })
  }

  return {
    isDark,
    toggleDarkMode,
    setDark,
    updateDarkClass,
  }
}
