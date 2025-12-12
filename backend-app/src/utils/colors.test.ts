import chalk from "./colors";

describe('setColor', () => {
  it('Deve retornar o texto com a cor Preta', () => {
    const blackText = chalk.black('Hello, World!');
    expect(blackText).toEqual('\x1b[30mHello, World!\x1b[0m');
  });

  it('Deve retornar o texto com a cor Vermelha', () => {
    const redText = chalk.red('Hello, World!');
    expect(redText).toEqual('\x1b[31mHello, World!\x1b[0m');
  });
});