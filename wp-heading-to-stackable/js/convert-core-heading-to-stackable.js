( function( wp ) {
    if ( ! wp || ! wp.data || ! wp.blocks ) {
        return;
    }

    const { subscribe, select, dispatch } = wp.data;
    const blockEditorStore = 'core/block-editor';

    // Stackable Heading block name
    const STACKABLE_HEADING_BLOCK = 'stackable/heading';

    let lastPostContent = null;

    const convertCoreHeadings = () => {
        const blocks = select( blockEditorStore ).getBlocks();
        if ( ! blocks ) return;

        const walk = ( blockList ) => {
            blockList.forEach( ( block ) => {
                if ( block.name === 'core/heading' ) {
                    const { content, level } = block.attributes || {};

                    // Determine tag from level: 1..6 => h1..h6, default h2
                    const tagName = 'h' + ( level || 2 );

                    // Replace core/heading with stackable/heading
                    dispatch( blockEditorStore ).replaceBlocks(
                        block.clientId,
                        wp.blocks.createBlock( STACKABLE_HEADING_BLOCK, {
                            // IMPORTANT: these match your Stackable Heading attributes:
                            text: content || '',
                            textTag: tagName,

                            // Optionally set any defaults you want:
                            // contentAlign: '',
                            // textAlign: '',
                        } )
                    );
                }

                if ( block.innerBlocks && block.innerBlocks.length ) {
                    walk( block.innerBlocks );
                }
            } );
        };

        walk( blocks );
    };

    // Watch for changes in post content and convert any new core/heading blocks
    subscribe( () => {
        const editor = select( 'core/editor' );
        if ( ! editor ) return;

        const newContent = editor.getEditedPostContent();
        if ( newContent === lastPostContent ) {
            return;
        }

        lastPostContent = newContent;
        convertCoreHeadings();
    } );
} )( window.wp );