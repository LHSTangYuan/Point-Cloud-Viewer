import { useRef } from 'react'
import { FiUpload } from 'react-icons/fi'

export default function FileUploader({ onFileSelect, loading }) {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()

    const file = e.dataTransfer.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: '20px',
        padding: '20px'
      }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <FiUpload size={48} color="#888" />
      <h2 style={{ fontSize: '24px', fontWeight: 'normal', margin: 0 }}>
        点云查看器
      </h2>
      <p style={{ color: '#888', margin: 0, textAlign: 'center' }}>
        支持 PLY、PCD、XYZ 格式
      </p>

      <button
        onClick={handleClick}
        disabled={loading}
        style={{
          padding: '12px 32px',
          fontSize: '16px',
          background: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.6 : 1,
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          if (!loading) e.target.style.background = '#45a049'
        }}
        onMouseLeave={(e) => {
          if (!loading) e.target.style.background = '#4CAF50'
        }}
      >
        {loading ? '加载中...' : '选择文件'}
      </button>

      <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>
        或拖拽文件到此处
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept=".ply,.pcd,.xyz"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  )
}
