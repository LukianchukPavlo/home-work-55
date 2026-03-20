import { promises as fs } from 'node:fs';

async function writeFileAsync(filename: string, content: string): Promise<void> {
    try {
        await fs.writeFile(filename, content)
        console.log('Файл успішно записано');
    } catch(error) {
        console.error('Помилка при записі файлу:', error);
    } 
}


writeFileAsync('example.txt', 'Привіт, це тестовий файл!')

async function readFileAsync(filename: string):Promise<string> {
        
    try{
        const content = await fs.readFile(filename, "utf-8")
        console.log('Файл успішно прочитано:', content);
        return content;
    } catch (error) {
        const err = error as any;

        if (err.code === "ENOENT") {
            console.error('Файл не існує:', filename)
        } else {
            console.error('Помилка при читанні файлу:', error);
        }
        throw error;
    }
}


readFileAsync('example.txt')
  .then((content) => {
    console.log('Прочитаний вміст:', content)
  })
  .catch((error) => {
    console.error('Помилка:', error)
  })


async function deleteFileAsync(filename: string): Promise<void> {
    try {
        await fs.unlink(filename)
        console.log('Файл успішно видалено')
    }  catch(error)  {
    const err = error as any 
    if (err.code === 'ENOENT') {
      console.error('Файл не існує:', filename)
    } else {
      console.error('Помилка при видаленні файлу:', error)
    }
    throw error
  }
}

writeFileAsync('example.txt', 'Привіт, це тестовий файл!').then(() => {
deleteFileAsync('example.txt')
})