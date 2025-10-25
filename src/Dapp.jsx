import { useState } from 'react';
import { ethers } from 'ethers';

const styles = {
  root: {
    minHeight: '100vh',
    minWidth: '100vw',
    width: '100vw',
    height: '100vh',
    background: 'radial-gradient(ellipse at 60% 40%, #23272f 60%, #18181b 100%)',
    color: '#fff',
    fontFamily: 'Inter, system-ui, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    margin: 0,
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 0,
    overflow: 'auto',
  },
  card: {
    background: 'rgba(20,20,20,0.98)',
    border: '1.5px solid #282828',
    borderRadius: 22,
    boxShadow: '0 8px 48px 0 #000b',
    padding: '44px 36px 36px 36px',
    minWidth: 340,
    maxWidth: 420,
    width: '90vw',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 22,
    zIndex: 2,
  },
  title: {
    fontWeight: 800,
    fontSize: 32,
    letterSpacing: 1,
    marginBottom: 8,
    textAlign: 'center',
    background: 'linear-gradient(90deg, #fbbf24 0%, #f472b6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '0 2px 12px #0008',
  },
  label: {
    fontWeight: 500,
    fontSize: 15,
    marginBottom: 4,
    color: '#b3b3b3',
    marginTop: 8,
  },
  input: {
    background: '#18181b',
    border: '1.5px solid #333',
    borderRadius: 10,
    color: '#fff',
    padding: '12px 16px',
    fontSize: 17,
    marginBottom: 8,
    outline: 'none',
    transition: 'border 0.2s',
    width: '100%',
    boxSizing: 'border-box',
  },
  button: {
    background: 'linear-gradient(90deg, #fbbf24 0%, #f472b6 100%)',
    color: '#18181b',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 17,
    padding: '14px 0',
    cursor: 'pointer',
    marginTop: 12,
    marginBottom: 8,
    transition: 'opacity 0.2s',
    boxShadow: '0 2px 12px 0 #0005',
    width: '100%',
  },
  status: {
    color: '#fbbf24',
    fontWeight: 500,
    marginTop: 10,
    textAlign: 'center',
    fontSize: 15,
  },
  hash: {
    color: '#f472b6',
    fontWeight: 500,
    marginTop: 10,
    wordBreak: 'break-all',
    textAlign: 'center',
    fontSize: 14,
  },
  error: {
    color: '#f87171',
    fontWeight: 500,
    marginTop: 10,
    textAlign: 'center',
    fontSize: 15,
  },
  connected: {
    color: '#fbbf24',
    fontWeight: 500,
    fontSize: 15,
    marginBottom: 8,
    textAlign: 'center',
    wordBreak: 'break-all',
  },
};

function Dapp() {
  const [account, setAccount] = useState(null);
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [txStatus, setTxStatus] = useState('');
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  // Connect wallet
  const connectWallet = async () => {
    setError('');
    if (!window.ethereum) {
      setError('MetaMask or compatible wallet not found');
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
    } catch (err) {
      setError('User rejected wallet connection');
    }
  };

  // Send CELO transaction
  const sendTransaction = async () => {
    setError('');
    setTxStatus('');
    setTxHash('');
    if (!window.ethereum) {
      setError('Wallet not found');
      return;
    }
    if (!account) {
      setError('Connect wallet first');
      return;
    }
    if (!to || !amount) {
      setError('Recipient and amount required');
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      setTxStatus('Sending...');
      const tx = await signer.sendTransaction({
        to,
        value: ethers.parseEther(amount),
        chainId: 11142220,
      });
      setTxStatus('Waiting for confirmation...');
      await tx.wait();
      setTxStatus('Transaction confirmed!');
      setTxHash(tx.hash);
    } catch (err) {
      setError(err.message || 'Transaction failed');
      setTxStatus('');
    }
  };

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        <div style={styles.title}>Celo Sepolia dApp</div>
        {!account ? (
          <button style={styles.button} onClick={connectWallet}>Connect Wallet</button>
        ) : (
          <div style={styles.connected}>Connected: {account}</div>
        )}
        <form
          onSubmit={e => {
            e.preventDefault();
            sendTransaction();
          }}
          style={{ width: '100%' }}
          autoComplete="off"
        >
          <div style={styles.label}>Recipient Address</div>
          <input
            style={styles.input}
            placeholder="0x..."
            value={to}
            onChange={e => setTo(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          <div style={styles.label}>Amount (CELO)</div>
          <input
            style={styles.input}
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            autoComplete="off"
            type="number"
            min="0"
            step="any"
          />
          <button style={styles.button} type="submit" disabled={!account}>Send</button>
        </form>
        {txStatus && <div style={styles.status}>{txStatus}</div>}
        {txHash && <div style={styles.hash}>Tx Hash: <a href={`https://celo-sepolia.blockscout.com/tx/${txHash}`} target="_blank" rel="noopener noreferrer" style={{color:'#f472b6',textDecoration:'underline'}}>View</a></div>}
        {error && <div style={styles.error}>{error}</div>}
      </div>
      {/* Subtle background effect */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'none',
        background: 'radial-gradient(circle at 70% 30%, #fbbf2422 0%, #23272f00 60%)',
        opacity: 0.7,
      }} />
    </div>
  );
}

export default Dapp;
