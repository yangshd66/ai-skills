const guides = import.meta.glob<string>('../guides/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
export const guideText = (id: string) => guides['../guides/' + id + '.md']
