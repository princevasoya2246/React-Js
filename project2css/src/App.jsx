const styles = {
  background: {
    backgroundColor: 'lightgray',
    padding: '20px',
  },
  heading: {
    color: 'green',
    fontSize: '35px',
    textAlign: 'center',
  },
  paragraph: {
    color: 'blue',
    fontSize: '24px',
    textAlign: 'center',
  },

}

function App() {

  return (
    <div style={styles.background}>
      <h1 style={styles.heading}>Hello, World!</h1>
      <p style={styles.paragraph}>This is a simple React application.</p>
      <h1 style={{ color: 'red', fontSize: '30px', textAlign: 'center' }}>This is a heading with inline styles.</h1>
    </div>
  )
}

export default App
