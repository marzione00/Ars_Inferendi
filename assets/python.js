// Le righe evidenziate seguono il passo selezionato. Nessun interprete nel browser.
export function python(id, v, step) {
  const mark = (source, active) => ({ lines: source.split('\n'), active });
  if (id === 'regressione')
    return mark(
      `data = [(2, 6), (4, 8), (3, 5), (1, 3)]
w = 1.0
eta = ${v}
for i in range(len(data)):
    x, y = data[i]
    estimate = w * x
    error = estimate - y
    loss = error**2 / 2
    grad = error * x
    w = w - eta * grad
    print(i + 1, w, w * x)`,
      [4 + (step % 6)],
    );
  if (id === 'rete')
    return mark(
      `from math import exp, log, log2

def sigmoid(t):
    return 1 / (1 + exp(-t))

x = ${v}
w, v = 1.0, -1.0
h = sigmoid(w * x)
q = sigmoid(v * h)
loss = -log2(q)
d = (q - 1) / log(2)
grad_v = d * h
grad_w = d * v * h * (1 - h) * x
w = w - 0.8 * grad_w
v = v - 0.8 * grad_v
new_q = sigmoid(v * sigmoid(w * x))
print(loss, -log2(new_q))`,
      [[5, 6], [7], [8], [9], [10, 11], [12], [13, 14, 15, 16]][step],
    );
  if (id === 'classificazione')
    return mark(
      `from math import exp, log, log2
p = 0.8
q = ${v} / 100
z = log(q / (1 - q))
for i in range(10):
    q = 1 / (1 + exp(-z))
    cost = -p * log2(q) - (1-p) * log2(1-q)
    grad = (q - p) / log(2)
    print(i, q, cost, grad)
    z = z - 1.7 * grad`,
      step === 0 ? [2, 3] : [5, 6, 7, 8],
    );
  return null;
}
