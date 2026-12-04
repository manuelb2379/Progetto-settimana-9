import { Component } from 'react';
import MovieModal from './MovieModal';

class PosterCard extends Component {
    state = {
        showModal: false,
    }

    openModal = () => this.setState({ showModal: true })

    closeModal = () => this.setState({ showModal: false })

    render() {
        const { movie } = this.props
        const hasPoster = movie.Poster !== 'N/A' //omdb manda "N/A" quando il poster non c'è
        return (
            <>
            {/* poster cliccabile */}
            <button type='button' className='poster-card' onClick={this.openModal}>
                {hasPoster ? (
                    <img src={movie.Poster} alt={movie.Title} className='poster-img' />
                ) : (
                    <span className='poster-empty'>{movie.Title}</span>
                )}
            </button>

            {/* modale c'è solo quando è aperta */}
            {this.state.showModal && <MovieModal movie={movie} onClose={this.closeModal} />}
            </>
        )
    }
};

export default PosterCard

