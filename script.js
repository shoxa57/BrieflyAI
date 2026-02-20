// ============================================
// 5. BRIEFLY AI SYSTEM
// ============================================
const sumBtn = document.getElementById('sum-btn');
const sumInput = document.getElementById('sum-input');
const sumOutput = document.getElementById('sum-output');

if (sumBtn) {
    sumBtn.addEventListener('click', () => {
        const text = sumInput.value.trim();
        
        if (text.length < 60) {
            sumOutput.innerHTML = '<span style="color: #ff4757; font-family: Orbitron;">[!] ERROR: INSUFFICIENT_DATA_LENGTH</span>';
            return;
        }

        // Visual feedback for processing
        sumOutput.innerHTML = `
            <div style="color: var(--primary-color); font-family: Orbitron;">
                <i class="fas fa-sync fa-spin"></i> ANALYZING_NEURAL_LAYERS...
            </div>`;

        setTimeout(() => {
            const sentences = text.split(/[.!?]/).filter(s => s.trim().length > 25);
            
            // Heuristic summarization (taking top relevant sentences)
            const summary = sentences.slice(0, 3).join('. ') + '.';
            const compression = Math.round((summary.length / text.length) * 100);

            sumOutput.innerHTML = `
                <div class="highlight-summary">
                    ${summary}
                </div>
                <div style="margin-top: 25px; font-family: 'Orbitron'; font-size: 0.7rem; color: var(--primary-color); display: flex; justify-content: space-between;">
                    <span>COMPRESSION_RATIO: ${compression}%</span>
                    <span>STATUS: SUCCESS</span>
                </div>
            `;
        }, 1500);
    });
}