'use client'

import React, { useEffect } from 'react'
import {
    Box,
    Divider,
    Tooltip,
    IconButton,
    Select,
    MenuItem,
    Popover,
    TextField,
    Button,
    Typography
} from '@mui/material'
import { useEditor, EditorContent } from '@tiptap/react'
import type { Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { Color } from '@tiptap/extension-color'
import { TextStyle } from '@tiptap/extension-text-style'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableHeader from '@tiptap/extension-table-header'
import TableCell from '@tiptap/extension-table-cell'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import FontFamily from '@tiptap/extension-font-family'
import Placeholder from '@tiptap/extension-placeholder'

// ─── Constants ────────────────────────────────────────────────────────────────

const FONT_FAMILIES = [
    { label: 'Default', value: '' },
    { label: 'Arial', value: 'Arial' },
    { label: 'Georgia', value: 'Georgia' },
    { label: 'Times New Roman', value: 'Times New Roman' },
    { label: 'Courier New', value: 'Courier New' },
    { label: 'Verdana', value: 'Verdana' },
    { label: 'Trebuchet MS', value: 'Trebuchet MS' },
    { label: 'Impact', value: 'Impact' }
]

const FONT_SIZES = ['10', '12', '14', '16', '18', '20', '24', '28', '32', '36', '48', '72']

const TEXT_COLORS = [
    '#000000', '#434343', '#666666', '#999999', '#b7b7b7', '#cccccc', '#d9d9d9', '#ffffff',
    '#ff0000', '#ff4500', '#ff8c00', '#ffd700', '#008000', '#00ced1', '#0000ff', '#8b008b',
    '#ff69b4', '#a52a2a', '#dc143c', '#ff6347', '#32cd32', '#20b2aa', '#4169e1', '#9400d3'
]

const HIGHLIGHT_COLORS = [
    '#ffff00', '#00ff00', '#00ffff', '#ff69b4', '#ff8c00', '#ee82ee', '#ffa07a', '#ffffff'
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const Sep = () => <Divider orientation='vertical' flexItem sx={{ mx: 0.5, my: 0.5 }} />

const toolBtnSx = (active: boolean) => ({
    borderRadius: 1,
    fontSize: '0.78rem',
    p: '3px 5px',
    minWidth: 26,
    height: 28,
    bgcolor: active ? 'primary.main' : 'transparent',
    color: active ? 'primary.contrastText' : 'text.primary',
    '&:hover': { bgcolor: active ? 'primary.dark' : 'action.hover' }
})

// ─── Color Picker ─────────────────────────────────────────────────────────────

function ColorPickerPopover({
    colors,
    onSelect,
    children
}: {
    colors: string[]
    onSelect: (color: string) => void
    children: React.ReactNode
}) {
    const [anchor, setAnchor] = React.useState<null | HTMLElement>(null)

    return (
        <>
            <Box onClick={(e) => setAnchor(e.currentTarget as HTMLElement)} sx={{ cursor: 'pointer', display: 'inline-flex' }}>
                {children}
            </Box>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
                <Box sx={{ p: 1.5, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 0.5, width: 220 }}>
                    {colors.map((color) => (
                        <Box key={color} onClick={() => { onSelect(color); setAnchor(null) }}
                            sx={{
                                width: 22, height: 22, bgcolor: color, borderRadius: 0.5, cursor: 'pointer',
                                border: '1px solid rgba(0,0,0,0.15)',
                                '&:hover': { transform: 'scale(1.2)', border: '2px solid #333' },
                                transition: 'all 0.1s'
                            }}
                        />
                    ))}
                </Box>
            </Popover>
        </>
    )
}

// ─── Link Button ──────────────────────────────────────────────────────────────

function LinkButton({ editor }: { editor: Editor }) {
    const [anchor, setAnchor] = React.useState<null | HTMLElement>(null)
    const [url, setUrl] = React.useState('')

    const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
        setUrl(editor.getAttributes('link').href || '')
        setAnchor(e.currentTarget)
    }

    const handleSet = () => {
        if (url) editor.chain().focus().setLink({ href: url, target: '_blank' }).run()
        else editor.chain().focus().unsetLink().run()
        setAnchor(null)
    }

    return (
        <>
            <Tooltip title='Insert Link'>
                <IconButton size='small' onClick={handleOpen} sx={toolBtnSx(editor.isActive('link'))}>🔗</IconButton>
            </Tooltip>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
                <Box sx={{ p: 2, display: 'flex', gap: 1, alignItems: 'center', width: 340 }}>
                    <TextField size='small' fullWidth label='URL' value={url}
                        onChange={(e) => setUrl(e.target.value)} placeholder='https://example.com'
                        onKeyDown={(e) => e.key === 'Enter' && handleSet()} />
                    <Button variant='contained' size='small' onClick={handleSet}>Set</Button>
                    {editor.isActive('link') && (
                        <Button size='small' color='error'
                            onClick={() => { editor.chain().focus().unsetLink().run(); setAnchor(null) }}>
                            Remove
                        </Button>
                    )}
                </Box>
            </Popover>
        </>
    )
}

// ─── Image Button ─────────────────────────────────────────────────────────────

function ImageButton({ editor }: { editor: Editor }) {
    const [anchor, setAnchor] = React.useState<null | HTMLElement>(null)
    const [src, setSrc] = React.useState('')

    const handleInsert = () => {
        if (src) { editor.chain().focus().setImage({ src }).run(); setAnchor(null); setSrc('') }
    }

    return (
        <>
            <Tooltip title='Insert Image'>
                <IconButton size='small' onClick={(e) => setAnchor(e.currentTarget)} sx={toolBtnSx(false)}>🖼</IconButton>
            </Tooltip>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
                <Box sx={{ p: 2, display: 'flex', gap: 1, alignItems: 'center', width: 360 }}>
                    <TextField size='small' fullWidth label='Image URL' value={src}
                        onChange={(e) => setSrc(e.target.value)} placeholder='https://...'
                        onKeyDown={(e) => e.key === 'Enter' && handleInsert()} />
                    <Button variant='contained' size='small' onClick={handleInsert}>Insert</Button>
                </Box>
            </Popover>
        </>
    )
}

// ─── Table Button ─────────────────────────────────────────────────────────────

function TableButton({ editor }: { editor: Editor }) {
    const [anchor, setAnchor] = React.useState<null | HTMLElement>(null)
    const [rows, setRows] = React.useState(3)
    const [cols, setCols] = React.useState(3)

    const handleInsert = () => {
        editor.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run()
        setAnchor(null)
    }

    return (
        <>
            <Tooltip title='Insert Table'>
                <IconButton size='small' onClick={(e) => setAnchor(e.currentTarget)} sx={toolBtnSx(false)}>⊞</IconButton>
            </Tooltip>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
                <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1.5, width: 220 }}>
                    <Typography variant='caption' fontWeight={600}>Insert Table</Typography>
                    <Box display='flex' gap={1}>
                        <TextField size='small' label='Rows' type='number' value={rows}
                            onChange={(e) => setRows(Number(e.target.value))} inputProps={{ min: 1, max: 20 }} sx={{ width: 90 }} />
                        <TextField size='small' label='Cols' type='number' value={cols}
                            onChange={(e) => setCols(Number(e.target.value))} inputProps={{ min: 1, max: 20 }} sx={{ width: 90 }} />
                    </Box>
                    <Button variant='contained' size='small' onClick={handleInsert}>Insert</Button>
                </Box>
            </Popover>
        </>
    )
}

// ─── Toolbar ─────────────────────────────────────────────────────────────────

function EditorToolbar({ editor }: { editor: Editor | null }) {
    const [currentColor, setCurrentColor] = React.useState('#000000')
    const [currentHighlight, setCurrentHighlight] = React.useState('#ffff00')

    if (!editor) return null

    const activeHeading =
        editor.isActive('heading', { level: 1 }) ? 'h1' :
        editor.isActive('heading', { level: 2 }) ? 'h2' :
        editor.isActive('heading', { level: 3 }) ? 'h3' :
        editor.isActive('heading', { level: 4 }) ? 'h4' :
        editor.isActive('heading', { level: 5 }) ? 'h5' :
        editor.isActive('heading', { level: 6 }) ? 'h6' : 'p'

    const applyColor = (color: string) => {
        setCurrentColor(color)
        editor.chain().focus().setColor(color).run()
    }

    const applyHighlight = (color: string) => {
        setCurrentHighlight(color)
        editor.chain().focus().toggleHighlight({ color }).run()
    }

    return (
        <Box sx={{
            display: 'flex', flexWrap: 'wrap', gap: 0.25, alignItems: 'center',
            p: 1, bgcolor: 'action.hover', borderBottom: '1px solid', borderColor: 'divider',
            position: 'sticky', top: 0, zIndex: 10
        }}>

            <Tooltip title='Undo (Ctrl+Z)'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().undo().run()}>↩</IconButton>
            </Tooltip>
            <Tooltip title='Redo (Ctrl+Y)'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().redo().run()}>↪</IconButton>
            </Tooltip>

            <Sep />

            <Select size='small' defaultValue='' displayEmpty
                onChange={(e) => {
                    const val = e.target.value
                    if (!val) editor.chain().focus().unsetFontFamily().run()
                    else editor.chain().focus().setFontFamily(val).run()
                }}
                sx={{ height: 28, fontSize: '0.75rem', minWidth: 130 }}>
                {FONT_FAMILIES.map((f) => (
                    <MenuItem key={f.value} value={f.value} sx={{ fontFamily: f.value || 'inherit', fontSize: '0.8rem' }}>
                        {f.label}
                    </MenuItem>
                ))}
            </Select>

            <Select size='small' defaultValue='16' displayEmpty
                onChange={(e) => {
                    editor.chain().focus().setMark('textStyle', { fontSize: `${e.target.value}px` }).run()
                }}
                sx={{ height: 28, fontSize: '0.75rem', minWidth: 58, ml: 0.5 }}>
                {FONT_SIZES.map((s) => (
                    <MenuItem key={s} value={s} sx={{ fontSize: '0.8rem' }}>{s}</MenuItem>
                ))}
            </Select>

            <Sep />

            <Select size='small' value={activeHeading}
                onChange={(e) => {
                    const val = e.target.value
                    if (val === 'p') editor.chain().focus().setParagraph().run()
                    else editor.chain().focus().setHeading({ level: Number(val.replace('h', '')) as 1 | 2 | 3 | 4 | 5 | 6 }).run()
                }}
                sx={{ height: 28, fontSize: '0.75rem', minWidth: 108 }}>
                <MenuItem value='p' sx={{ fontSize: '0.82rem' }}>Paragraph</MenuItem>
                <MenuItem value='h1' sx={{ fontSize: '1.2rem', fontWeight: 700 }}>Heading 1</MenuItem>
                <MenuItem value='h2' sx={{ fontSize: '1.1rem', fontWeight: 700 }}>Heading 2</MenuItem>
                <MenuItem value='h3' sx={{ fontSize: '1rem', fontWeight: 700 }}>Heading 3</MenuItem>
                <MenuItem value='h4' sx={{ fontSize: '0.9rem', fontWeight: 700 }}>Heading 4</MenuItem>
                <MenuItem value='h5' sx={{ fontSize: '0.85rem', fontWeight: 700 }}>Heading 5</MenuItem>
                <MenuItem value='h6' sx={{ fontSize: '0.8rem', fontWeight: 700 }}>Heading 6</MenuItem>
            </Select>

            <Sep />

            <Tooltip title='Bold (Ctrl+B)'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('bold'))} onClick={() => editor.chain().focus().toggleBold().run()}><b>B</b></IconButton>
            </Tooltip>
            <Tooltip title='Italic (Ctrl+I)'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('italic'))} onClick={() => editor.chain().focus().toggleItalic().run()}><i>I</i></IconButton>
            </Tooltip>
            <Tooltip title='Underline (Ctrl+U)'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('underline'))} onClick={() => editor.chain().focus().toggleUnderline().run()}><u>U</u></IconButton>
            </Tooltip>
            <Tooltip title='Strikethrough'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('strike'))} onClick={() => editor.chain().focus().toggleStrike().run()}><s>S</s></IconButton>
            </Tooltip>
            <Tooltip title='Inline Code'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('code'))} onClick={() => editor.chain().focus().toggleCode().run()}>{'<>'}</IconButton>
            </Tooltip>
            <Tooltip title='Subscript'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('subscript'))} onClick={() => editor.chain().focus().toggleSubscript().run()}>X₂</IconButton>
            </Tooltip>
            <Tooltip title='Superscript'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('superscript'))} onClick={() => editor.chain().focus().toggleSuperscript().run()}>X²</IconButton>
            </Tooltip>

            <Sep />

            <ColorPickerPopover colors={TEXT_COLORS} onSelect={applyColor}>
                <Tooltip title='Text Color'>
                    <Box sx={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        cursor: 'pointer', px: 0.6, py: 0.3, borderRadius: 1, height: 28, justifyContent: 'center',
                        '&:hover': { bgcolor: 'action.selected' }
                    }}>
                        <Typography sx={{ fontSize: '0.82rem', fontWeight: 800, color: currentColor, lineHeight: 1 }}>A</Typography>
                        <Box sx={{ width: 18, height: 3, bgcolor: currentColor, borderRadius: 0.5, mt: 0.3 }} />
                    </Box>
                </Tooltip>
            </ColorPickerPopover>

            <ColorPickerPopover colors={HIGHLIGHT_COLORS} onSelect={applyHighlight}>
                <Tooltip title='Highlight Color'>
                    <Box sx={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        cursor: 'pointer', px: 0.6, py: 0.3, borderRadius: 1, height: 28, justifyContent: 'center',
                        '&:hover': { bgcolor: 'action.selected' }
                    }}>
                        <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, bgcolor: currentHighlight, px: 0.3, borderRadius: 0.3, lineHeight: 1.4 }}>ab</Typography>
                        <Box sx={{ width: 18, height: 3, bgcolor: currentHighlight, borderRadius: 0.5, mt: 0.3 }} />
                    </Box>
                </Tooltip>
            </ColorPickerPopover>

            <Sep />

            <Tooltip title='Align Left'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive({ textAlign: 'left' }))} onClick={() => editor.chain().focus().setTextAlign('left').run()}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-start' }}>
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 10 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                    </Box>
                </IconButton>
            </Tooltip>
            <Tooltip title='Align Center'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive({ textAlign: 'center' }))} onClick={() => editor.chain().focus().setTextAlign('center').run()}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' }}>
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 10 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                    </Box>
                </IconButton>
            </Tooltip>
            <Tooltip title='Align Right'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive({ textAlign: 'right' }))} onClick={() => editor.chain().focus().setTextAlign('right').run()}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-end' }}>
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 10 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                    </Box>
                </IconButton>
            </Tooltip>
            <Tooltip title='Justify'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive({ textAlign: 'justify' }))} onClick={() => editor.chain().focus().setTextAlign('justify').run()}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                        <Box sx={{ height: 2, bgcolor: 'currentColor', width: 14 }} />
                    </Box>
                </IconButton>
            </Tooltip>

            <Sep />

            <Tooltip title='Bullet List'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('bulletList'))} onClick={() => editor.chain().focus().toggleBulletList().run()}>• ≡</IconButton>
            </Tooltip>
            <Tooltip title='Numbered List'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('orderedList'))} onClick={() => editor.chain().focus().toggleOrderedList().run()}>1. ≡</IconButton>
            </Tooltip>

            <Sep />

            <Tooltip title='Increase Indent'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().sinkListItem('listItem').run()}>→|</IconButton>
            </Tooltip>
            <Tooltip title='Decrease Indent'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().liftListItem('listItem').run()}>|←</IconButton>
            </Tooltip>

            <Sep />

            <Tooltip title='Blockquote'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('blockquote'))} onClick={() => editor.chain().focus().toggleBlockquote().run()}>❝</IconButton>
            </Tooltip>
            <Tooltip title='Code Block'>
                <IconButton size='small' sx={toolBtnSx(editor.isActive('codeBlock'))} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>{'{ }'}</IconButton>
            </Tooltip>
            <Tooltip title='Horizontal Rule'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().setHorizontalRule().run()}>─</IconButton>
            </Tooltip>
            <Tooltip title='Line Break'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().setHardBreak().run()}>↵</IconButton>
            </Tooltip>

            <Sep />

            <LinkButton editor={editor} />
            <ImageButton editor={editor} />
            <TableButton editor={editor} />

            {editor.isActive('table') && (
                <>
                    <Sep />
                    <Tooltip title='Add Column After'><IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().addColumnAfter().run()}>+Col</IconButton></Tooltip>
                    <Tooltip title='Delete Column'><IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().deleteColumn().run()}>-Col</IconButton></Tooltip>
                    <Tooltip title='Add Row After'><IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().addRowAfter().run()}>+Row</IconButton></Tooltip>
                    <Tooltip title='Delete Row'><IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().deleteRow().run()}>-Row</IconButton></Tooltip>
                    <Tooltip title='Merge Cells'><IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().mergeCells().run()}>⊠</IconButton></Tooltip>
                    <Tooltip title='Split Cell'><IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().splitCell().run()}>⊟</IconButton></Tooltip>
                    <Tooltip title='Delete Table'><IconButton size='small' sx={{ ...toolBtnSx(false), color: 'error.main' }} onClick={() => editor.chain().focus().deleteTable().run()}>✕Tbl</IconButton></Tooltip>
                </>
            )}

            <Sep />

            <Tooltip title='Clear Formatting'>
                <IconButton size='small' sx={toolBtnSx(false)} onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}>Tx</IconButton>
            </Tooltip>
            <Tooltip title='Clear All Content'>
                <IconButton size='small' sx={{ ...toolBtnSx(false), color: 'error.light' }} onClick={() => editor.chain().focus().clearContent().run()}>🗑</IconButton>
            </Tooltip>

        </Box>
    )
}

// ─── Editor Styles ────────────────────────────────────────────────────────────

const editorContentSx = {
    '& .ProseMirror': {
        minHeight: 320,
        maxHeight: 580,
        overflowY: 'auto',
        p: 2.5,
        outline: 'none',
        fontSize: '0.95rem',
        lineHeight: 1.8,
        color: 'text.primary',
        '& h1': { fontSize: '2rem', fontWeight: 700, mb: 1, mt: 1.5 },
        '& h2': { fontSize: '1.6rem', fontWeight: 700, mb: 1, mt: 1.5 },
        '& h3': { fontSize: '1.3rem', fontWeight: 600, mb: 0.8, mt: 1.2 },
        '& h4': { fontSize: '1.1rem', fontWeight: 600, mb: 0.5, mt: 1 },
        '& h5': { fontSize: '1rem', fontWeight: 600, mb: 0.5 },
        '& h6': { fontSize: '0.9rem', fontWeight: 600, mb: 0.5, color: 'text.secondary' },
        '& p': { mb: 0.8 },
        '& ul, & ol': { pl: 3, mb: 1 },
        '& li': { mb: 0.25 },
        '& blockquote': {
            borderLeft: '4px solid', borderColor: 'primary.main',
            pl: 2, ml: 0, my: 1.5, color: 'text.secondary', fontStyle: 'italic'
        },
        '& code': {
            bgcolor: 'action.hover', borderRadius: 0.5, px: 0.5,
            fontFamily: 'monospace', fontSize: '0.85em'
        },
        '& pre': {
            bgcolor: 'grey.900', color: '#e0e0e0', borderRadius: 1,
            p: 2, my: 1.5, overflowX: 'auto', fontFamily: 'monospace', fontSize: '0.85rem'
        },
        '& pre code': { bgcolor: 'transparent', color: 'inherit' },
        '& hr': { border: 'none', borderTop: '2px solid', borderColor: 'divider', my: 2 },
        '& a': { color: 'primary.main', textDecoration: 'underline', cursor: 'pointer' },
        '& img': { maxWidth: '100%', borderRadius: 1, my: 0.5 },
        '& table': {
            borderCollapse: 'collapse', width: '100%', my: 1.5,
            '& th, & td': { border: '1px solid', borderColor: 'divider', p: '6px 10px', fontSize: '0.88rem', verticalAlign: 'top' },
            '& th': { bgcolor: 'action.selected', fontWeight: 700 }
        },
        '& p.is-editor-empty:first-child::before': {
            content: 'attr(data-placeholder)',
            color: 'text.disabled', pointerEvents: 'none', float: 'left', height: 0
        }
    }
}

// ─── RichEditor Props ─────────────────────────────────────────────────────────

export interface RichEditorProps {
    value: string
    onChange: (val: string) => void
    placeholder?: string
    minHeight?: number
    maxHeight?: number
}

// ─── RichEditor Component (Default Export) ────────────────────────────────────

export default function RichEditor({
    value,
    onChange,
    placeholder = 'Start typing here...',
    minHeight = 320,
    maxHeight = 580
}: RichEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({ heading: { levels: [1, 2, 3, 4, 5, 6] } }),
            Underline,
            TextAlign.configure({ types: ['heading', 'paragraph'] }),
            TextStyle,
            Color,
            Highlight.configure({ multicolor: true }),
            Link.configure({ openOnClick: false }),
            Image.configure({ inline: true }),
            Table.configure({ resizable: true }),
            TableRow,
            TableHeader,
            TableCell,
            Subscript,
            Superscript,
            FontFamily,
            Placeholder.configure({ placeholder })
        ],
        content: value,
        immediatelyRender: false,
        onUpdate: ({ editor }) => onChange(editor.getHTML())
    })

    useEffect(() => {
        if (!editor || editor.isDestroyed) return
        if (editor.getHTML() !== value) {
            editor.commands.setContent(value)
        }
    }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

    const dynamicSx = {
        ...editorContentSx,
        '& .ProseMirror': {
            ...editorContentSx['& .ProseMirror'],
            minHeight,
            maxHeight
        }
    }

    return (
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, overflow: 'hidden', ...dynamicSx }}>
            <EditorToolbar editor={editor} />
            <EditorContent editor={editor} />
        </Box>
    )
}