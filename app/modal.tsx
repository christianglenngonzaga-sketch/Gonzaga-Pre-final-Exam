import { useCallback, useState } from "react";

export default function NumberGrid() {
  const [size, setSize] = useState(10);
  const [inputVal, setInputVal] = useState("10");
  const [selected, setSelected] = useState<number | null>(null);
  const [neighbors, setNeighbors] = useState<Set<number>>(new Set());

  const handleCellClick = useCallback(
    (idx: number) => {
      const row = Math.floor(idx / size);
      const col = idx % size;
      const newNeighbors = new Set<number>();

      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
            newNeighbors.add(nr * size + nc);
          }
        }
      }

      setSelected(idx);
      setNeighbors(newNeighbors);
    },
    [size]
  );

  const handleRegenerate = () => {
    const val = parseInt(inputVal, 10);
    if (!isNaN(val) && val >= 2 && val <= 20) {
      setSize(val);
      setSelected(null);
      setNeighbors(new Set());
    }
  };

  const pad = size > 10 ? 3 : 2;
  const fmt = (n: number) => String(n).padStart(pad, "0");

  const sortedNeighbors = Array.from(neighbors).sort((a, b) => a - b);

  const cellSize = size > 15 ? 28 : size > 10 ? 32 : 36;
  const fontSize = size > 15 ? 10 : size > 10 ? 11 : 12;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>App</h2>
      <hr style={styles.divider} />

      {/* Grid */}
      <div style={styles.gridWrap}>
        <div
          style={{
            display: "inline-grid",
            gridTemplateColumns: `repeat(${size}, ${cellSize}px)`,
            border: "1px solid #ccc",
          }}
        >
          {Array.from({ length: size * size }, (_, i) => {
            const isSelected = selected === i;
            const isNeighbor = neighbors.has(i);
            return (
              <div
                key={i}
                onClick={() => handleCellClick(i)}
                style={{
                  width: cellSize,
                  height: cellSize,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize,
                  cursor: "pointer",
                  border: "0.5px solid #ccc",
                  userSelect: "none",
                  backgroundColor: isSelected
                    ? "#2979FF"
                    : isNeighbor
                    ? "#BBDEFB"
                    : "#fff",
                  color: isSelected ? "#fff" : "#222",
                  fontWeight: isSelected ? 600 : 400,
                  transition: "background-color 0.1s",
                }}
              >
                {fmt(i)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Info */}
      <div style={styles.infoBox}>
        {selected !== null ? (
          <>
            <p style={styles.infoText}>
              selected = {fmt(selected)}
            </p>
            <p style={styles.infoText}>
              {sortedNeighbors.map(fmt).join(", ")}
            </p>
          </>
        ) : (
          <p style={styles.infoText}>Select a number to see its neighbors.</p>
        )}
      </div>

      {/* Controls */}
      <p style={styles.label}>Enter the number of Rows and Columns:</p>
      <input
        type="number"
        min={2}
        max={20}
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleRegenerate} style={styles.button}>
        REGENERATE
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    fontFamily: "sans-serif",
    maxWidth: 600,
    margin: "0 auto",
    padding: "16px 20px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },
  title: {
    fontSize: 22,
    fontWeight: 600,
    margin: "0 0 12px",
    color: "#111",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #ddd",
    margin: "0 0 20px",
  },
  gridWrap: {
    display: "flex",
    justifyContent: "center",
    marginBottom: 16,
    overflowX: "auto",
  },
  infoBox: {
    minHeight: 48,
    marginBottom: 16,
  },
  infoText: {
    margin: "2px 0",
    fontSize: 14,
    color: "#222",
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: "#333",
  },
  input: {
    display: "block",
    width: "100%",
    padding: "10px",
    fontSize: 16,
    textAlign: "center",
    border: "1px solid #ccc",
    borderRadius: 6,
    marginBottom: 10,
    boxSizing: "border-box",
    backgroundColor: "#fff",
  },
  button: {
    display: "block",
    width: "100%",
    padding: "14px",
    fontSize: 15,
    fontWeight: 700,
    letterSpacing: "0.08em",
    backgroundColor: "#2979FF",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};
